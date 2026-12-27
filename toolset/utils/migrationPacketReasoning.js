// Local dispatch targets. Codex launches the agents, the toolset never changes
// global model settings or treats a requested effort as measured usage.
const levels = ['low', 'medium', 'high', 'xhigh', 'max'];
const critical = /^(desktop-bridge|runtime-bootstrap|ynison|audio-graph|main-lifecycle|main-audio)(-|$)/;
const staticFile = /\.(css|svg|png|jpe?g|webp|woff2?|ttf)$/i;
const isCritical = (packet) => critical.test(packet.id);

function ceiling(plan) {
    const level = plan.maxEffort === undefined ? 'max' : plan.maxEffort;
    if (!levels.includes(level)) throw new Error('maxEffort must be one of ' + levels.join(', '));
    return level;
}

function complexity(g, p) {
    const budget = g.budgets.get(p.id);
    const items = p.items.map((id) => g.items.get(id));
    const share = budget.tokens / budget.limit;
    const deps = new Set(p.dependsOn).size;
    const sensitive = isCritical(p);
    const uncertain = items.some((item) => {
        if (item.module == null) return false;
        const candidates = item.candidates ?? [];
        return candidates.length !== 1 || !candidates[0].baselineEqual;
    });
    const reasons = [];
    if (sensitive) reasons.push('critical-contract');
    if (p.independentReview) reasons.push('independent-review');
    if (uncertain) reasons.push('webpack-mapping');
    if (share >= 0.75) reasons.push('large-input');
    if (deps >= 4) reasons.push('many-dependencies');
    if (reasons.length) return { base: sensitive && (share >= 0.75 || deps >= 4) ? 'max' : 'xhigh', reasons };

    const mechanical = /^(translations|main-locale)(-|$)/.test(p.id) || items.every((item) => staticFile.test(item.file));
    if (mechanical && share <= 0.25 && deps <= 2) return { base: 'medium', reasons: ['small-static-or-locale'] };
    return { base: 'high', reasons: ['standard'] };
}

function reasoning(g, p, active) {
    const { base, reasons } = complexity(g, p);
    const limit = ceiling(g.plan);
    // A replacement, a stale draft or a pause is not a rejected review.
    // Final findings live separately and only count against their named packet.
    const rejected = (active?.reviews ?? []).filter((r) => r.result === 'changes').length;
    const reopened = (g.state?.integrationHistory ?? []).filter((r) => r.result === 'changes' && r.reopen === p.id).length;
    const failures = rejected + reopened;
    const bounded = (index) => levels[Math.min(index, levels.indexOf(limit))];
    const worker = bounded(levels.indexOf(base) + failures);
    const reviewer = bounded(Math.max(levels.indexOf('xhigh'), levels.indexOf(worker)));
    return { base, worker, reviewer, failures, ceiling: limit, reasons };
}

module.exports = { ceiling, reasoning, isCritical };

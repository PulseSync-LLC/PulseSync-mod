const { initWorkspace, workspaceStatus, prepareItem, alignPreparedItem, checkWorkspace, auditWorkspace } = require('../utils/migrationSectors.js');
const { packetCommand, checkPackets } = require('../utils/migrationPackets.js');
const PACKET_ACTIONS = ['plan', 'next', 'analyze', 'packet', 'checkpoint', 'merge', 'review', 'complete'];
const FLAGS = [
    'workDir',
    'donor',
    'baseline',
    'target',
    'sector',
    'item',
    'baseFile',
    'targetFile',
    'targetModule',
    'mapping',
    'run',
    'reuse',
    'window',
    'parallel',
    'maxEffort',
    'dispatch',
    'seal',
    'id',
    'worker',
    'replacement',
    'session',
    'event',
    'note',
    'next',
    'reviewer',
    'result',
    'acknowledge',
    'reopen',
    'agentId',
];

module.exports = {
    name: 'migrate-sectors',
    description: 'планирует перенос мода, подбирает reasoning для каждого пакета и изолирует правки webpack',
    order: 72,
    usage: 'migrate-sectors <init|status|plan|next|analyze|packet|checkpoint|merge|review|complete|prepare|align|check|audit> --workDir=analysis/<migration> [--id=<packet>] [--item=<id>]',
    flags: FLAGS,
    stringFlags: FLAGS,
    flagDescriptions: {
        workDir: 'отдельная рабочая папка внутри analysis/',
        donor: 'Git ref старого мода до sync; фиксируется полный commit SHA',
        baseline: 'точный root старого чистого extracted build с package.json',
        target: 'точный root нового чистого extracted build с package.json',
        sector: 'фильтр status по ID сектора из ledger.json',
        item: 'ID врезки из inventory.json для prepare/align',
        baseFile: 'другой логический baseline path при перемещении модуля',
        targetFile: 'проверенный логический путь нового upstream файла',
        targetModule: 'проверенный новый webpack module ID',
        mapping: 'JSON-карта module IDs, exports, bindings/scopes и точных строк для align',
        run: 'имя новой подпапки alignment run; по умолчанию auto',
        reuse: 'prepare/align --reuse=true проверяет и переиспользует совпадающие входы',
        window: 'первый plan: размер окна в токенах, по умолчанию 128000, на чтение 35%',
        parallel: 'первый plan: общий лимит одновременно работающих агентов от 1 до 5 (по умолчанию 5)',
        maxEffort: 'первый plan: потолок reasoning исполнителей и ревьюеров (low, medium, high, xhigh, по умолчанию max)',
        dispatch: 'первый plan: dynamic (по умолчанию) или fixed. В dynamic следуйте next: analyze → analyzed → packet → handoff → merge → review → complete',
        seal: 'plan --seal=true фиксирует зависимости и режим очереди',
        id: 'пакет из next. В dynamic после analyze уточните scope.json, перед review выполните merge',
        worker: 'уникальное имя исполнителя при analyze либо при открытии пакета fixed',
        replacement: 'новый исполнитель при checkpoint --event=resume. Для уже сданной работы не нужен',
        session: 'packet и resume: по умолчанию CODEX_THREAD_ID, off отключает учёт',
        event: 'checkpoint: analyzed, progress, decision, handoff, compaction, recovered, rework, solo, regression, pause, resume',
        note: 'checkpoint, review или complete: решение, вывод ревью или итог',
        next: 'checkpoint: что сделать дальше',
        reviewer: 'автор review, без --id проводится итоговое ревью всех пакетов',
        result: 'review: pass или changes. При повышении reasoning запустите нового worker из ответа в том же слоте',
        acknowledge: 'отпечаток из review после перепроверки изменённых целей и ledger',
        reopen: 'итоговое review --result=changes --reopen=<id> возвращает один пакет на исправление',
        agentId: 'checkpoint: реальный agent_id исполнителя для проверки покрытия телеметрии',
    },
    async execute({ args, core }) {
        const repo = core.constants.REPO_ROOT;
        const options = { ...args, repo, targetModule: args.targetModule === undefined ? undefined : String(args.targetModule) };
        const action = args._[1];
        let result;
        if (PACKET_ACTIONS.includes(action)) {
            result = packetCommand(action, options);
        } else if (action === 'init') {
            if (!args.donor || !args.baseline || !args.target) throw new Error('init требует --donor, --baseline и --target с точными snapshot paths');
            result = initWorkspace(options);
        } else if (action === 'status') {
            result = workspaceStatus(options);
            for (const sector of result.sectors) console.log(`${sector.title}: ${JSON.stringify(sector.counts)}`);
            console.log(`Незакрытых врезок: ${result.pending.length}; ошибок исходных маркеров: ${result.inventoryIssues.length}`);
            console.log(result.notice);
            if (args.sector) console.log(JSON.stringify(result.pending, null, 2));
            return;
        } else if (action === 'prepare') {
            if (!args.item) throw new Error('prepare требует --item');
            result = prepareItem(options);
        } else if (action === 'align') {
            if (!args.item) throw new Error('align требует --item подготовленной врезки');
            result = alignPreparedItem(options);
        } else if (action === 'check') {
            result = checkWorkspace(options);
            if (result.ok) checkPackets(options);
            if (!result.ok) process.exitCode = 1;
        } else if (action === 'audit') {
            result = auditWorkspace(options);
            if (!result.ok) process.exitCode = 1;
        } else throw new Error('Укажите действие: init, status, plan, next, analyze, packet, checkpoint, merge, review, complete, prepare, align, check или audit');
        console.log(JSON.stringify(result, null, 2));
    },
};

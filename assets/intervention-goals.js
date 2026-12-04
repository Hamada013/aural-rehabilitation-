/* Goals of «التأهيل السمعي» for the children's accounts dashboard in the tools site. The goals themselves live in
 * assets/lessons.js (load it first): every lesson level lists short goals with the stations that measure them.
 * A goal id is '<lesson>.<level>.<index>'. Each station play moves the goal's estimate halfway toward its score;
 * a goal is achieved when every station scored 80% (the app's own rule), after 3 plays in a row at 80%+, or when
 * the therapist rated it 80%. Talking goals are rated by the therapist only. */
((root) => {
    'use strict';
    const APP = { id: 'aural', name: 'التأهيل السمعي', therapistKey: 'aural-rehabilitation-therapist', progress: () => root.AuralProgress };
    const LESSONS = root.AURAL_LESSONS || [];
    const GOALS = LESSONS.map(lesson => ({
        id: lesson.id, title: lesson.title, text: 'يسمع الطفل ويفهم ويتكلّم في درس «' + lesson.title + '»: ' + (lesson.subtitle || '') + '.', sources: lesson.source ? ['medel-babies', 'asha-hl'] : ['medel', 'asha-hl'],
        short: [1, 2, 3].flatMap(level => (lesson.goals?.[level]?.items || []).map((goal, index) => ({
            id: `${lesson.id}.${level}.${index}`, text: goal.text, where: `${lesson.title} · المستوى ${level}`,
            lesson: lesson.id, level, stations: goal.stations || lesson.stations.map(s => s.id), speak: !!goal.speak
        })))
    }));
    const SOURCES = {
        'asha-hl': { label: 'ASHA Practice Portal: Hearing Loss in Children', url: 'https://www.asha.org/practice-portal/clinical-topics/hearing-loss-in-children/' },
        medel: { label: 'MED-EL Lesson Kits', url: 'https://www.medel.com/support/rehabilitation' },
        'medel-babies': { label: 'MED-EL Lesson Kits for Babies', url: 'https://www.medel.com/support/rehabilitation' }
    };
    // Ready plans; the plan also fills itself with the level the child is playing (assets/store.js, syncPlan).
    const pick = (ids, level) => GOALS.filter(g => ids.includes(g.id)).flatMap(g => g.short.filter(s => s.level === level).map(s => s.id));
    const FIRST = ['b-routines', 'b-mess', 'b-move'], NEXT = ['my-house', 'my-kitchen', 'transport', 'buses', 'animals', 'pets', 'body', 'faces', 'food', 'fruits', 'zoo', 'monkeys', 'birds', 'nature', 'bugs', 'ocean', 'sharks', 'clothes', 'hats', 'colours', 'shapes', 'jobs', 'fire', 'family', 'hobbies', 'tales', 'pony', 'shop', 'picnic', 'birthday'];
    const PLANS = [
        { id: 'start', title: 'بداية', text: 'أصوات اللعب: الدروس ١–٣، المستوى الأول', goals: pick(FIRST, 1) },
        { id: 'middle', title: 'متوسط', text: 'معلومة واحدة: الدروس من ٤، المستوى الأول', goals: pick(NEXT, 1) },
        { id: 'advanced', title: 'متقدم', text: 'معلومتان: الدروس من ٤، المستوى الثاني', goals: pick(NEXT, 2) }
    ];
    const ACHIEVED = 80;
    const byId = new Map(GOALS.flatMap(goal => goal.short.map(item => [item.id, { ...item, long: goal }])));
    function estimate(child) {
        const out = {}, log = [...(child?.aural?.log || [])].sort((a, b) => a.t - b.t), progress = child?.aural?.progress || {};
        for (const item of byId.values()) {
            const rate = progress[item.lesson]?.rate?.[`${item.level}.${item.id.split('.').pop()}`];
            const plays = item.speak ? [] : log.filter(r => r.l === item.lesson && r.v === item.level && item.stations.includes(r.s));
            if (!plays.length && !rate) continue;
            const goal = out[item.id] = { percent: null, sessions: 0, streak: 0, achieved: null, history: [] };
            for (const play of plays) {
                goal.percent = goal.percent == null ? play.pct : Math.round((goal.percent + play.pct) / 2);
                goal.sessions++; goal.streak = play.pct >= ACHIEVED ? goal.streak + 1 : 0;
                goal.last = new Date(play.t).toISOString(); goal.history.push({ date: goal.last, score: play.pct, percent: goal.percent });
                if (goal.streak >= 3 && !goal.achieved) goal.achieved = goal.last;
            }
            const best = progress[item.lesson]?.pct || {};
            if (!goal.achieved && plays.length && item.stations.every(s => (best[`${item.level}.${s}`] || 0) >= ACHIEVED)) goal.achieved = goal.last;
            if (rate && (item.speak || !goal.last || rate.t >= Date.parse(goal.last))) { goal.percent = rate.pct; goal.last = new Date(rate.t).toISOString(); goal.history.push({ date: goal.last, score: rate.pct, percent: rate.pct }); goal.sessions ||= 1; if (rate.pct >= ACHIEVED && !goal.achieved) goal.achieved = goal.last; }
        }
        return out;
    }
    /** Suggested next goals: the next goals in lesson order that are not in the plan or achieved yet. */
    function suggest(planIds, achievedIds, limit = 3) {
        const busy = new Set([...planIds, ...achievedIds]);
        return [...byId.keys()].filter(id => !busy.has(id)).slice(0, limit);
    }
    const api = { APP, GOALS, ACHIEVED, LEVELS: [20, 40, 60, 80], PLANS, SOURCES, estimate, suggest, short: id => byId.get(id) || null };
    if (typeof module !== 'undefined') module.exports = api;
    root.InterventionGoals = api;
})(globalThis);

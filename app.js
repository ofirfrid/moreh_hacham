/* ==========================================================================
   מורה חכם - קובץ לוגיקה ראשי (app.js)
   ========================================================================== */

const teamMembers = [
    {
        id: "yuval",
        name: "יובל יוסף",
        role: 'מובילת פיתוח הדרכה <span style="white-space: nowrap;">ופדגוגיה דיגיטלית</span>',
        accentColor: "#11A3B8",
        shortBio: "מתמחה בתרגום מטרות לימודיות לתהליכי למידה מובנים ונגישים לתלמידי יסודי.",
        fullBio: "יובל מביאה איתה ניסיון עשיר בעיצוב למידה והבנה עמוקה של עולם התוכן בבית הספר היסודי. היא מובילה את התשתית הפדגוגית של הסטודיו ומוודאת שכל כלי AI מותאם לרמת ההבנה, השפה והסקרנות של תלמידי כיתות א׳–ו׳.",
        skills: ["עיצוב למידה (Instructional Design)", "פדגוגיה לכיתות א׳–ו׳", "כתיבת מחוונים והערכה", "הנגשת תוכן לימודי"],
        interests: ["למידה מותאמת אישית", "שילוב AI בהוראת שפה ומדעים", "פיתוח חשיבה ביקורתית אצל ילדים"],
        projects: [
            "מחולל מבחנים ודפי עבודה מדורגים לפי רמות קושי",
            "מערכת להתאמת טקסטים עיוניים לתלמידים מתקשים ומצטיינים"
        ],
        contribution: "אחראית על דיוק התוצרים הפדגוגיים שמפיקים כלי הסטודיו ועל התאמתם לתוכנית הלימודים של משרד החינוך.",
        photoUrl: "images/yuval.png"
    },
    {
        id: "noya",
        name: "נויה מרקוס",
        role: "מעצבת חוויית משתמש (UX/UI) ומיתוג חזותי",
        accentColor: "#14364D",
        shortBio: "מעצבת ממשקים ידידותיים ונקיים שמאפשרים לכל מורה ליצור תוצרים בלי ידע טכני.",
        fullBio: "נויה מובילה את השפה החזותית ואת חוויית המשתמש של סטודיו 'מורה חכם'. המטרה שלה היא להפוך כלים טכנולוגיים מתקדמים לממשק פשוט, מזמין וברור בעברית, כך שכל מורה ירגיש בנוח מהלחיצה הראשונה.",
        skills: ["עיצוב ממשקים (UI/UX)", "איור ומיתוג חינוכי", "אפיון חוויית משתמש", "עיצוב מצגות ותבניות"],
        interests: ["עיצוב ממוקד-אדם בחינוך", "תקשורת חזותית לילדים", "מיקרו-אינטראקציות ואנימציית ממשק"],
        projects: [
            "עיצוב השפה החזותית ודמות הינשוף של 'מורה חכם'",
            "אפיון ועיצוב מחולל המצגות הכיתתיות של הסטודיו"
        ],
        contribution: "דואגת שכל כלי, מצגת ודף עבודה שיוצאים מהסטודיו ייראו אסתטיים, קריאים ומזמינים עבור מורים ותלמידים כאחד.",
        photoUrl: "images/noya.png"
    },
    {
        id: "shir",
        name: "שיר לניאדו",
        role: "מובילת שילוב כלי AI והנדסת פרומפטים חינוכית",
        accentColor: "#0D8294",
        shortBio: "מפתחת המודלים והתבניות החכמות שמאחורי מחוללי המבחנים, המשחקים והתוכן.",
        fullBio: "שיר מתמחה בחיבור שבין מודלי שפה מתקדמים לבין הצרכים היומיומיים של מורים בכיתה. היא בונה את מנגנוני ה-AI שמאחורי הקלעים, כך שהמורה לא צריך לנסח פקודות מורכבות אלא מקבל תוצר מדויק בלחיצת כפתור.",
        skills: ["הנדסת פרומפטים חינוכית", "אוטומציה של תהליכי למידה", "בקרת איכות לתוצרי AI", "טכנולוגיות למידה (EdTech)"],
        interests: ["בינה מלאכותית יוצרת בחינוך", "אתיקה ושימוש בטוח ב-AI בבתי ספר", "כלים חכמים לחיסכון בזמן למורים"],
        projects: [
            "מנוע יצירת חידוני הטריוויה ומשחקי הזיכרון הכיתתיים",
            "תבניות חכמות ליצירת מערכי שיעור תוך 15 שניות"
        ],
        contribution: "מתרגמת צרכים של מורים למנועי AI חכמים ואמינים שמייצרים תוצרים איכותיים בעברית תקנית.",
        photoUrl: "images/shir.png"
    },
    {
        id: "ofir",
        name: "אופיר פריד",
        role: "מובילת תוכן אינטראקטיבי, משחוק ואנימציה",
        accentColor: "#F39C12",
        shortBio: "יוצרת עולמות של סרטוני למידה, סיפורים מונפשים ומשחקים שמרתקים את הכיתה.",
        fullBio: "אופיר מתמקדת בהפיכת למידה פסיבית לחוויה אקטיבית ומלאת דמיון. היא מפתחת את כלי הסטודיו בתחום הווידאו, האנימציה ומשחוק הלמידה, כדי לעזור למורים להסביר גם מושגים מופשטים בצורה ויזואלית ומהנה.",
        skills: ["משחוק הלמידה (Gamification)", "כתיבת תסריטים וסטוריבורד", "הפקת סרטוני למידה ואנימציה", "הדרכת צוותי הוראה"],
        interests: ["סיפור סיפורים דיגיטלי (Digital Storytelling)", "למידה מבוססת משחק", "יצירתיות בכיתה היסודית"],
        projects: [
            "סטודיו ליצירת סרטוני הסבר קצרים ואנימציות לכיתה",
            "ערכת משחקי גיבוש וידע לחגים ומועדים ביסודי"
        ],
        contribution: "אחראית על הפן היצירתי והחווייתי של הכלים, ומבטיחה שכל תוצר יעורר סקרנות והשתתפות אצל התלמידים.",
        photoUrl: "images/ofir.png"
    }
];

function toggleMobileMenu() {
    const navLinks = document.getElementById('navLinks');
    if (navLinks) navLinks.classList.toggle('open');
}

/* עמוד אודות: הצגת כרטיסי הצוות */
function renderTeamGrid() {
    const grid = document.getElementById('teamGrid');
    if (!grid) return;

    grid.innerHTML = teamMembers.map(member => `
    <div class="member-card">
      <a href="member.html?id=${member.id}">
        <div class="avatar-slot">
          <img src="${member.photoUrl}" alt="${member.name}" />
        </div>
        <h3>${member.name}</h3>
        <div class="member-role">${member.role}</div>
        <p class="member-bio-short">${member.shortBio}</p>
        <span class="btn btn-outline" style="padding: 8px 20px; font-size: 0.9rem;">צפייה בפרופיל האישי ←</span>
      </a>
    </div>
  `).join('');
}

/* עמוד פרופיל אישי: טעינת נתוני חברת הצוות לפי פרמטר בכתובת */
function initMemberProfilePage() {
    const container = document.getElementById('memberProfileContainer');
    if (!container) return;

    const params = new URLSearchParams(window.location.search);
    const memberId = params.get('id') || 'yuval';
    const member = teamMembers.find(m => m.id === memberId) || teamMembers[0];

    document.title = `${member.name} | מורה חכם`;

    container.innerHTML = `
    <div class="profile-wrapper" style="border-top: 6px solid ${member.accentColor};">
      <div class="profile-header">
        <div class="profile-avatar-large" id="profile-avatar-${member.id}">
          <img src="${member.photoUrl}" alt="${member.name}" />
        </div>

        <div style="flex: 1;">
          <span class="section-tag">צוות סטודיו "מורה חכם"</span>
          <h1 style="font-size: 2.2rem; margin-bottom: 6px;">${member.name}</h1>
          <div style="font-size: 1.15rem; font-weight: 700; color: ${member.accentColor}; margin-bottom: 14px;">
            ${member.role}
          </div>
          <p style="font-size: 1.05rem; color: var(--text-main); max-width: 720px; margin-bottom: 0;">
            ${member.fullBio}
          </p>
        </div>
      </div>

      <div class="profile-details-grid">
        <div class="profile-block">
          <h4>כישורים ותחומי התמחות</h4>
          <div class="skill-tags">
            ${member.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
          </div>
        </div>

        <div class="profile-block">
          <h4>תחומי עניין מקצועיים</h4>
          <ul style="padding-right: 18px; color: var(--text-main);">
            ${member.interests.map(item => `<li style="margin-bottom: 6px;">${item}</li>`).join('')}
          </ul>
        </div>

        <div class="profile-block">
          <h4>עבודות ופרויקטים רלוונטיים בסטודיו</h4>
          <ul style="padding-right: 18px; color: var(--text-main);">
            ${member.projects.map(proj => `<li style="margin-bottom: 6px;">${proj}</li>`).join('')}
          </ul>
        </div>

        <div class="profile-block" style="background: var(--teal-soft); border-color: var(--teal);">
          <h4>התרומה לשירותי הסטודיו</h4>
          <p style="color: var(--navy); font-weight: 500;">${member.contribution}</p>
        </div>
      </div>
    </div>
  `;
}

/* עמוד ארגז הכלים: סינון ומחולל AI */
function filterTools(category, btnElement) {
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    btnElement.classList.add('active');

    document.querySelectorAll('.tool-card').forEach(card => {
        card.style.display = (category === 'all' || card.dataset.category === category) ? 'flex' : 'none';
    });
}

function setSimulatorPreset(tool, grade, topic) {
    const toolEl = document.getElementById('simTool');
    const gradeEl = document.getElementById('simGrade');
    const topicEl = document.getElementById('simTopic');
    if (toolEl && gradeEl && topicEl) {
        toolEl.value = tool;
        gradeEl.value = grade;
        topicEl.value = topic;
        generateLessonAsset();
        document.getElementById('aiSimulator').scrollIntoView({ behavior: 'smooth' });
    }
}

function generateLessonAsset() {
    const toolEl = document.getElementById('simTool');
    const gradeEl = document.getElementById('simGrade');
    const topicEl = document.getElementById('simTopic');
    const titleEl = document.getElementById('simResultTitle');
    const bodyEl = document.getElementById('simResultBody');

    if (!toolEl || !gradeEl || !topicEl || !titleEl || !bodyEl) return;

    const tool = toolEl.value;
    const grade = gradeEl.value;
    const topic = topicEl.value.trim() || "נושא כללי לכיתה";

    titleEl.textContent = `תוצר מוכן: ${tool} • ${grade} • ${topic}`;

    const templates = {
        "מבחן": `מבחן מותאם ל${grade} בנושא: "${topic}"\n\nחלק א׳ – שאלות רב-ברירה (40 נקודות):\n1. מהו העיקרון המרכזי שלמדנו בנושא ${topic}?\n   א. תהליך מחזורי המתרחש באופן טבעי\n   ב. שינוי חד-פעמי ללא השפעה על הסביבה\n   ג. תופעה שמתרחשת רק במעבדה\n\nחלק ב׳ – שאלות הבנה ויישום (60 נקודות):\n2. הסבירו במילים שלכם כיצד "${topic}" בא לידי ביטוי בחיי היומיום שלנו.\n3. הביאו דוגמה אחת מהכיתה או מהבית הקשורה לנושא.`,
        "משחק לימודי": `חידון טריוויה כיתתי ל${grade} בנושא: "${topic}"\n\nסיבוב 1 – חימום מהיר (100 נק׳ לשאלה):\n• שאלה 1: נכון או לא נכון? נושא "${topic}" משפיע ישירות על הסביבה שלנו. (תשובה: נכון!)\n• שאלה 2: השלימו את המשפט – המרכיב החשוב ביותר ב${topic} הוא ________.\n\nסיבוב 2 – אתגר הקבוצות (300 נק׳):\n• משימת בזק: לכל קבוצה יש 45 שניות לכתוב 3 עובדות שלמדנו על "${topic}"!`,
        "מצגת לכיתה": `מבנה מצגת מוכנה להקרנה (${grade}) – "${topic}"\n\n• שקופית 1 (פתיחה מסקרנת): תמונה גדולה + שאלת חשיבה לכיתה.\n• שקופית 2 (מושגי יסוד): 3 כרטיסיות צבעוניות המסבירות את "${topic}" בשפה פשוטה.\n• שקופית 3 (המחשה חזותית): תרשים זרימה ברור עם אייקונים מותאמי גיל.\n• שקופית 4 (פעילות בזוגות): משימת דיון קצרה של 3 דקות.`,
        "סרטון למידה": `תסריט לסרטון למידה (אורך: 90 שניות | מותאם ל${grade})\n\n[00:00–00:20] פתיח מונפש: הינשוף החכם מברך את התלמידים ושואל שאלה מפתיעה על "${topic}".\n[00:20–00:55] הסבר מרכזי: הדגמה ויזואלית של שלבי התהליך ב"${topic}" בליווי כתוביות ברורות.\n[00:55–01:30] שאלת סיכום אינטראקטיבית לדיון בכיתה.`,
        "אנימציה חינוכית": `סטוריבורד לאנימציה חינוכית (${grade}) – "${topic}"\n\n• סצנה 1: דמות מאוירת נתקלת בתעלומה הקשורה ל"${topic}".\n• סצנה 2: גילוי הרמזים שלב אחר שלב.\n• סצנה 3: פתרון התעלומה וחיזוק המסר הלימודי לכיתה.`,
        "הנגשת טקסט": `קטע קריאה מותאם ל${grade} בנושא: "${topic}"\n\n• רמה א׳ (תומכת): משפטים קצרים ומילון מושגים בצד הדף.\n• רמה ב׳ (כיתתית): טקסט עיוני מלא ב-3 פסקאות + שאלות הבנת הנקרא.\n• רמה ג׳ (מאתגרת): הרחבה להעמקה + שאלת חקר למצטיינים.`
    };

    bodyEl.textContent = templates[tool] || templates["מבחן"];
}

function copyGeneratedText() {
    const text = document.getElementById('simResultBody').textContent;
    navigator.clipboard.writeText(text).then(() => {
        alert("התוצר הועתק ללוח!");
    });
}

/* עמוד צור קשר: שליחת טופס */
function handleContactSubmit(event) {
    event.preventDefault();
    const toast = document.getElementById('contactToast');
    if (toast) {
        toast.style.display = 'block';
        event.target.reset();
        setTimeout(() => { toast.style.display = 'none'; }, 5000);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    renderTeamGrid();
    initMemberProfilePage();
    generateLessonAsset();
});
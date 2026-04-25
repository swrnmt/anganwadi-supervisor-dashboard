import { useState, useEffect, useCallback, useRef } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell,
} from "recharts";

// ─── COLOUR TOKENS ────────────────────────────────────────────────────────────
const C = {
  orange:      "#F97316",
  orange2:     "#FB923C",
  orangeLight: "#FFF4ED",
  orangeMid:   "#FFE0C4",
  orangeBdr:   "#FED7AA",
  border:      "#E5E5E7",
  borderSoft:  "#F0F0F2",
  text:        "#111113",
  textSec:     "#3A3A40",
  sub:         "#6B6B75",
  muted:       "#9B9BA6",
  bg:          "#F4F4F6",
  card:        "#FFFFFF",
  surface:     "#FAFAFA",
  success:     "#16A34A",
  successBg:   "#F0FDF4",
  successBdr:  "#BBF7D0",
  warn:        "#D97706",
  warnBg:      "#FFFBEB",
  warnBdr:     "#FDE68A",
  danger:      "#DC2626",
  dangerBg:    "#FEF2F2",
  dangerBdr:   "#FECACA",
  info:        "#2563EB",
  infoBg:      "#EFF6FF",
  infoBdr:     "#BFDBFE",
};

// ─── TRANSLATIONS ─────────────────────────────────────────────────────────────
const LANG = {
  en: {
    appName:"Anganwadi", appSub:"Supervisor Dashboard",
    nav_dashboard:"Dashboard", nav_workers:"Workers", nav_addWorker:"Add Worker",
    nav_insights:"Insights", nav_myWork:"My Work",
    greeting_morning:"Good Morning", greeting_afternoon:"Good Afternoon", greeting_evening:"Good Evening",
    welcome:"Welcome back", happeningToday:"Here's what's happening today.",
    stat_totalWorkers:"Total Workers", stat_visits:"Visits This Week",
    stat_children:"Children Tracked", stat_alerts:"Active Alerts",
    stat_active:"currently active", stat_allCentres:"Across all centres",
    stat_allAng:"All Anganwadi centres", stat_needAttention:"Need supervisor attention",
    liveAlerts:"Live Alerts", highPriority:"high priority",
    recentActivity:"Recent Worker Activity", clickRow:"Click a row to view details",
    col_worker:"WORKER", col_area:"AREA", col_issue:"TOP ISSUE", col_status:"STATUS", col_visits:"VISITS",
    recentParent:"Recent Parent Updates", parentSub:"Latest messages sent by workers to parents",
    allWorkers:"All Workers",
    insights_title:"Insights", mostActive:"Most Active AI Users",
    mostActiveSub:"Workers using the AI support tool most frequently",
    commonIssues:"Common Issues Across Workers", commonIssuesSub:"Aggregated from all worker call histories",
    needsAttn:"worker(s) need attention",
    aiCalls:"AI calls", viewBtn:"View",
    todayAtt:"Today's Attendance", enrolled:"children enrolled",
    totalChildren:"Total Children", mealsServed:"Meals Served",
    normalWeight:"Normal Weight", needsAttention:"Needs Attention",
    quickActions:"Quick Actions",
    act_addChild:"Add Child", act_nutrition:"Nutrition Entry",
    act_health:"Health Check", act_attendance:"Mark Attendance",
    weeklyChart:"Weekly Attendance",
    nutritionStatus:"Nutrition Status",
    aiHistory:"AI Call History", callsRecorded:"calls recorded",
    parentMessages:"Parent Updates", updatesSent:"updates sent",
    tab_overview:"Overview", tab_aiCalls:"AI Calls", tab_parentMsgs:"Parent Messages",
    col_children:"CHILDREN", col_visitsWk:"VISITS / WK", col_alertsL:"ALERTS",
    mainIssues:"MAIN ISSUES", supervisorAction:"SUPERVISOR ACTION REQUIRED",
    todayPlan:"DAILY PLAN", activitySug:"ACTIVITY", nutritionTip:"NUTRITION TIP",
    weeklySchedule:"Weekly Schedule", editSchedule:"Edit Schedule", saveSchedule:"Save",
    approveAll:"Approve All", approved:"Approved", pendingApproval:"Pending",
    pending:"Pending", sent:"Sent",
    notifications:"Notifications", clearAll:"Clear all",
    viewProfile:"View Profile", editDetails:"Edit Details", logout:"Sign Out",
    active:"Active", inactive:"Inactive", onLeave:"On Leave",
    high:"High", medium:"Medium", low:"Low",
    collapse:"Collapse",
    addWorker_title:"Add New Worker", addWorker_sub:"Register a new Anganwadi worker to the system.",
    field_name:"Full Name", field_phone:"Phone Number", field_centre:"Centre Name",
    field_area:"Area / Ward", field_email:"Email Address", field_issue:"Primary Issue",
    field_status:"Status",
    saveWorker:"Add Worker", cancel:"Cancel",
    workerAdded:"Worker added successfully.",
    editMode:"Edit Profile",
    field_fullName:"Full Name", field_email2:"Email Address", field_phone2:"Phone Number",
    saveChanges:"Save Changes",
    logoutConfirm:"Are you sure you want to sign out?",
    yes:"Yes, Sign Out", no:"Cancel",
    loginTitle:"Sign in to Anganwadi", loginSub:"AI-powered supervisor dashboard",
    loginEmail:"Email address", loginPass:"Password", loginBtn:"Sign In",
    loginError:"Invalid credentials. Use: supervisor@anganwadi.gov.in / admin123",
    signupError:"Registration is currently restricted to authorised supervisors. Please contact your block office.",
    myWork_title:"My Work",
    search:"Search workers...",
    saveAttendance:"Save Attendance",
    noWorkers:"No workers found.",
  },
  hi: {
    appName:"आंगनवाड़ी", appSub:"पर्यवेक्षक डैशबोर्ड",
    nav_dashboard:"डैशबोर्ड", nav_workers:"कर्मचारी", nav_addWorker:"कर्मचारी जोड़ें",
    nav_insights:"अंतर्दृष्टि", nav_myWork:"मेरा कार्य",
    greeting_morning:"सुप्रभात", greeting_afternoon:"शुभ अपराह्न", greeting_evening:"शुभ संध्या",
    welcome:"वापसी पर स्वागत", happeningToday:"आज क्या हो रहा है।",
    stat_totalWorkers:"कुल कर्मचारी", stat_visits:"इस सप्ताह दौरे",
    stat_children:"ट्रैक किए बच्चे", stat_alerts:"सक्रिय अलर्ट",
    stat_active:"अभी सक्रिय", stat_allCentres:"सभी केंद्रों में",
    stat_allAng:"सभी आंगनवाड़ी केंद्र", stat_needAttention:"पर्यवेक्षक ध्यान आवश्यक",
    liveAlerts:"लाइव अलर्ट", highPriority:"उच्च प्राथमिकता",
    recentActivity:"हालिया कर्मचारी गतिविधि", clickRow:"विवरण के लिए क्लिक करें",
    col_worker:"कर्मचारी", col_area:"क्षेत्र", col_issue:"मुख्य समस्या", col_status:"स्थिति", col_visits:"दौरे",
    recentParent:"हालिया अभिभावक अपडेट", parentSub:"कर्मचारियों द्वारा भेजे संदेश",
    allWorkers:"सभी कर्मचारी",
    insights_title:"अंतर्दृष्टि", mostActive:"सबसे सक्रिय AI उपयोगकर्ता",
    mostActiveSub:"AI सहायता सबसे अधिक उपयोग करने वाले",
    commonIssues:"सामान्य समस्याएं", commonIssuesSub:"सभी कॉल इतिहास से संकलित",
    needsAttn:"कर्मचारी को ध्यान चाहिए",
    aiCalls:"AI कॉल", viewBtn:"देखें",
    todayAtt:"आज की उपस्थिति", enrolled:"बच्चे नामांकित",
    totalChildren:"कुल बच्चे", mealsServed:"भोजन परोसा",
    normalWeight:"सामान्य वजन", needsAttention:"ध्यान चाहिए",
    quickActions:"त्वरित कार्य",
    act_addChild:"बच्चा जोड़ें", act_nutrition:"पोषण प्रविष्टि",
    act_health:"स्वास्थ्य जांच", act_attendance:"उपस्थिति दर्ज",
    weeklyChart:"साप्ताहिक उपस्थिति",
    nutritionStatus:"पोषण स्थिति",
    aiHistory:"AI कॉल इतिहास", callsRecorded:"कॉल दर्ज",
    parentMessages:"अभिभावक अपडेट", updatesSent:"अपडेट भेजे",
    tab_overview:"अवलोकन", tab_aiCalls:"AI कॉल", tab_parentMsgs:"संदेश",
    col_children:"बच्चे", col_visitsWk:"दौरे/सप्ताह", col_alertsL:"अलर्ट",
    mainIssues:"मुख्य समस्याएं", supervisorAction:"पर्यवेक्षक कार्रवाई आवश्यक",
    todayPlan:"दैनिक योजना", activitySug:"गतिविधि", nutritionTip:"पोषण सुझाव",
    weeklySchedule:"साप्ताहिक कार्यक्रम", editSchedule:"संपादित करें", saveSchedule:"सहेजें",
    approveAll:"सभी स्वीकृत करें", approved:"स्वीकृत", pendingApproval:"लंबित",
    pending:"लंबित", sent:"भेजा",
    notifications:"सूचनाएं", clearAll:"सभी साफ करें",
    viewProfile:"प्रोफाइल देखें", editDetails:"विवरण संपादित", logout:"साइन आउट",
    active:"सक्रिय", inactive:"निष्क्रिय", onLeave:"छुट्टी पर",
    high:"उच्च", medium:"मध्यम", low:"निम्न",
    collapse:"संकुचित",
    addWorker_title:"नया कर्मचारी जोड़ें", addWorker_sub:"नए आंगनवाड़ी कर्मचारी को पंजीकृत करें।",
    field_name:"पूरा नाम", field_phone:"फोन नंबर", field_centre:"केंद्र का नाम",
    field_area:"क्षेत्र / वार्ड", field_email:"ईमेल पता", field_issue:"मुख्य समस्या",
    field_status:"स्थिति",
    saveWorker:"कर्मचारी जोड़ें", cancel:"रद्द करें",
    workerAdded:"कर्मचारी सफलतापूर्वक जोड़ा गया।",
    editMode:"प्रोफाइल संपादित करें",
    field_fullName:"पूरा नाम", field_email2:"ईमेल पता", field_phone2:"फोन नंबर",
    saveChanges:"परिवर्तन सहेजें",
    logoutConfirm:"क्या आप साइन आउट करना चाहते हैं?",
    yes:"हाँ, साइन आउट", no:"रद्द करें",
    loginTitle:"आंगनवाड़ी में साइन इन करें", loginSub:"AI-संचालित पर्यवेक्षक डैशबोर्ड",
    loginEmail:"ईमेल पता", loginPass:"पासवर्ड", loginBtn:"साइन इन करें",
    loginError:"गलत क्रेडेंशियल। उपयोग करें: supervisor@anganwadi.gov.in / admin123",
    signupError:"पंजीकरण केवल अधिकृत पर्यवेक्षकों के लिए है। कृपया अपने ब्लॉक कार्यालय से संपर्क करें।",
    myWork_title:"मेरा कार्य",
    search:"कर्मचारी खोजें...",
    saveAttendance:"उपस्थिति सहेजें",
    noWorkers:"कोई कर्मचारी नहीं मिला।",
  },
};

// ─── SEED DATA ────────────────────────────────────────────────────────────────
const INIT_WORKERS = [
  { id:"w1", name:"Priya Sharma",  centre:"Centre 4B", area:"Ward 4 – Sector B", issue:"Activity planning",  status:"Active",   visits:5, phone:"+91 98001 11111", email:"priya@anganwadi.gov.in"   },
  { id:"w2", name:"Meena Gupta",   centre:"Centre 7A", area:"Ward 7 – Sector A", issue:"Nutrition tracking", status:"Active",   visits:4, phone:"+91 98001 22222", email:"meena@anganwadi.gov.in"   },
  { id:"w3", name:"Rekha Verma",   centre:"Centre 2C", area:"Ward 2 – Sector C", issue:"Attendance",         status:"On Leave", visits:0, phone:"+91 98001 33333", email:"rekha@anganwadi.gov.in"   },
  { id:"w4", name:"Anita Devi",    centre:"Centre 5D", area:"Ward 5 – Sector D", issue:"Child handling",     status:"Active",   visits:6, phone:"+91 98001 44444", email:"anita@anganwadi.gov.in"   },
  { id:"w5", name:"Sunita Yadav",  centre:"Centre 9A", area:"Ward 9 – Sector A", issue:"Engagement",         status:"Inactive", visits:1, phone:"+91 98001 55555", email:"sunita@anganwadi.gov.in"  },
  { id:"w6", name:"Kavita Joshi",  centre:"Centre 3B", area:"Ward 3 – Sector B", issue:"Activity planning",  status:"Active",   visits:5, phone:"+91 98001 66666", email:"kavita@anganwadi.gov.in"  },
  { id:"w7", name:"Pooja Patel",   centre:"Centre 6C", area:"Ward 6 – Sector C", issue:"Nutrition tracking", status:"Active",   visits:4, phone:"+91 98001 77777", email:"pooja@anganwadi.gov.in"   },
  { id:"w8", name:"Nirmala Singh", centre:"Centre 1A", area:"Ward 1 – Sector A", issue:"Large group mgmt",   status:"Active",   visits:7, phone:"+91 98001 88888", email:"nirmala@anganwadi.gov.in" },
];

const ALERTS_DATA = [
  { id:1, sev:"high",   msg:"1 worker inactive with very low visit counts this week.", action:"Schedule supervisor visit" },
  { id:2, sev:"high",   msg:"2 centres have had 0 visits this week.",                 action:"Review immediately" },
  { id:3, sev:"medium", msg:"3 workers are struggling with activity planning.",        action:"Share resource pack" },
  { id:4, sev:"medium", msg:"3 workers need support with nutrition tracking.",         action:"Schedule nutrition training" },
  { id:5, sev:"low",    msg:"Nirmala Singh's centre has 33 children — highest load.",  action:"Contact ICDS block office" },
];

const PARENT_UPDATES = [
  { type:"learning",  text:"Your child was present today and enjoyed rhyme time!",                    by:"Sunita Yadav", centre:"Centre 9A", date:"Mar 28" },
  { type:"nutrition", text:"Nutrition tip: Groundnuts are a great protein snack for growing children.", by:"Meena Gupta",  centre:"Centre 7A", date:"Apr 9"  },
  { type:"nutrition", text:"Nutrition tip: Green leafy vegetables provide iron and Vitamin B.",        by:"Kavita Joshi", centre:"Centre 3B", date:"Apr 9"  },
  { type:"health",    text:"Health alert: Please keep your child home if they have fever or cough.",   by:"Pooja Patel",  centre:"Centre 6C", date:"Apr 9"  },
  { type:"learning",  text:"Your child named 6 animals in today's clay modelling activity!",           by:"Anita Devi",   centre:"Centre 5D", date:"Apr 8"  },
];

const AI_CALLS = [
  { date:"APR 10", q:"Children not listening during activities", a:"Try movement-based games before seated activities to increase engagement." },
  { date:"APR 8",  q:"Need activity ideas for 3–5 year olds",   a:"Use colour sorting with natural objects — leaves, stones, petals." },
  { date:"APR 5",  q:"How to handle a hyperactive child",        a:"Create a calm corner with soft toys. Give child a helper role during class." },
];

const WEEKLY_DATA = [
  { day:"Mon", attended:36, enrolled:42 },
  { day:"Tue", attended:40, enrolled:45 },
  { day:"Wed", attended:35, enrolled:40 },
  { day:"Thu", attended:43, enrolled:47 },
  { day:"Fri", attended:38, enrolled:43 },
  { day:"Sat", attended:27, enrolled:30 },
];

const NUTRITION_DATA = [
  { name:"Normal",   value:58, color:C.success },
  { name:"Moderate", value:28, color:C.warn    },
  { name:"Severe",   value:14, color:C.danger  },
];

const CHILDREN = [
  { id:"C001", name:"Aarav Sharma",  age:"2y 4m", weight:"10.2 kg", status:"normal",   lastVisit:"Today"      },
  { id:"C002", name:"Priya Kumari",  age:"3y 1m", weight:"12.1 kg", status:"normal",   lastVisit:"Today"      },
  { id:"C003", name:"Rahul Singh",   age:"1y 8m", weight:"7.8 kg",  status:"moderate", lastVisit:"Yesterday"  },
  { id:"C004", name:"Meera Devi",    age:"4y 0m", weight:"14.5 kg", status:"normal",   lastVisit:"Today"      },
  { id:"C005", name:"Arjun Patel",   age:"2y 9m", weight:"9.1 kg",  status:"severe",   lastVisit:"2 days ago" },
];

const ISSUE_OPTIONS = ["Activity planning","Nutrition tracking","Attendance","Child handling","Engagement","Large group mgmt","Reporting","Parent communication"].map(v => ({ value:v, label:v }));
const STATUS_OPTIONS = [{ value:"Active", label:"Active" }, { value:"On Leave", label:"On Leave" }, { value:"Inactive", label:"Inactive" }];

// ─── HELPERS ──────────────────────────────────────────────────────────────────
const initials = n => n.split(" ").map(w => w[0]).join("").slice(0,2).toUpperCase();

const statusSty = s => {
  if (s === "Active")   return { color: C.success, bg: C.successBg, bdr: C.successBdr };
  if (s === "On Leave") return { color: C.warn,    bg: C.warnBg,    bdr: C.warnBdr    };
  return                       { color: C.sub,     bg: "#F4F4F5",   bdr: C.border     };
};

const sevSty = s => {
  if (s === "high")   return { color: C.danger, bg: C.dangerBg, bar: C.danger, bdr: C.dangerBdr };
  if (s === "medium") return { color: C.warn,   bg: C.warnBg,   bar: C.warn,   bdr: C.warnBdr   };
  return                     { color: C.sub,    bg: C.surface,  bar: C.muted,  bdr: C.border     };
};

const typeSty = t => {
  if (t === "learning")  return { color: C.info,    bg: C.infoBg    };
  if (t === "nutrition") return { color: C.success, bg: C.successBg };
  if (t === "health")    return { color: C.danger,  bg: C.dangerBg  };
  return                        { color: C.sub,     bg: "#F4F4F5"   };
};

const issueSty = issue => {
  const map = {
    "Activity planning":   { color:"#7C3AED", bg:"#F5F3FF" },
    "Nutrition tracking":  { color:C.success, bg:C.successBg },
    "Attendance":          { color:C.danger,  bg:C.dangerBg  },
    "Child handling":      { color:C.orange,  bg:C.orangeLight },
    "Engagement":          { color:C.info,    bg:C.infoBg    },
    "Large group mgmt":    { color:C.warn,    bg:C.warnBg    },
  };
  return map[issue] || { color: C.sub, bg: "#F4F4F5" };
};

// ─── MICRO-COMPONENTS ─────────────────────────────────────────────────────────

function Avatar({ name, size = 36 }) {
  const colors = [
    ["#F97316","#FB923C"],["#7C3AED","#A855F7"],["#2563EB","#60A5FA"],
    ["#16A34A","#4ADE80"],["#D97706","#FCD34D"],
  ];
  const idx = (name.charCodeAt(0) + name.charCodeAt(name.length-1)) % colors.length;
  const [a, b] = colors[idx];
  return (
    <div style={{
      width:size, height:size, borderRadius:"50%", flexShrink:0,
      background:`linear-gradient(135deg, ${a} 0%, ${b} 100%)`,
      display:"flex", alignItems:"center", justifyContent:"center",
      color:"#fff", fontWeight:700, fontSize:Math.round(size * 0.34), letterSpacing:0.5,
      lineHeight:1,
    }}>{initials(name)}</div>
  );
}

function Badge({ label, color, bg, style = {} }) {
  return (
    <span style={{
      display:"inline-block", padding:"2px 8px", borderRadius:20,
      fontSize:10.5, fontWeight:600, color, background:bg,
      whiteSpace:"nowrap", letterSpacing:0.1, ...style,
    }}>{label}</span>
  );
}

function Card({ children, style = {}, hover = true }) {
  const [isHovered, setIsHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => hover && setIsHovered(true)}
      onMouseLeave={() => hover && setIsHovered(false)}
      style={{
        background:C.card, borderRadius:16, border:`1px solid ${C.border}`,
        boxShadow: isHovered
          ? "0 8px 28px rgba(0,0,0,0.09), 0 2px 6px rgba(0,0,0,0.04)"
          : "0 2px 8px rgba(0,0,0,0.05), 0 1px 2px rgba(0,0,0,0.03)",
        transition:"box-shadow 0.25s ease, transform 0.25s ease",
        transform: isHovered ? "translateY(-2px)" : "translateY(0)",
        ...style,
      }}>{children}</div>
  );
}

function Field({ label, value, onChange, type="text", placeholder="", error="" }) {
  const [focus, setFocus] = useState(false);
  return (
    <div style={{ marginBottom:14 }}>
      <div style={{ fontSize:11, fontWeight:600, color:C.sub, letterSpacing:0.5, marginBottom:5, textTransform:"uppercase" }}>{label}</div>
      <input
        type={type} value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
        style={{
          width:"100%", padding:"10px 13px", borderRadius:10,
          border:`1.5px solid ${error ? C.danger : focus ? C.orange : C.border}`,
          fontSize:13.5, color:C.text, background:"#fff", outline:"none",
          transition:"border-color 0.18s, box-shadow 0.18s",
          boxShadow: focus ? `0 0 0 3px ${C.orange}18` : "none",
          fontFamily:"inherit",
        }}
      />
      {error && <div style={{ fontSize:11, color:C.danger, marginTop:4 }}>{error}</div>}
    </div>
  );
}

function SelectField({ label, value, onChange, options }) {
  const [focus, setFocus] = useState(false);
  return (
    <div style={{ marginBottom:14 }}>
      <div style={{ fontSize:11, fontWeight:600, color:C.sub, letterSpacing:0.5, marginBottom:5, textTransform:"uppercase" }}>{label}</div>
      <select value={value} onChange={e => onChange(e.target.value)}
        onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}
        style={{
          width:"100%", padding:"10px 13px", borderRadius:10,
          border:`1.5px solid ${focus ? C.orange : C.border}`,
          fontSize:13.5, color:C.text, background:"#fff", outline:"none", cursor:"pointer",
          transition:"border-color 0.18s",
          boxShadow: focus ? `0 0 0 3px ${C.orange}18` : "none",
          fontFamily:"inherit",
        }}>
        {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  );
}

function Btn({ children, onClick, variant="primary", style={}, disabled=false }) {
  const [hov, setHov] = useState(false);
  const [pressed, setPressed] = useState(false);
  const base = {
    padding:"10px 18px", borderRadius:10, border:"none",
    cursor:disabled?"not-allowed":"pointer", fontSize:13.5, fontWeight:600,
    transition:"all 0.18s ease", display:"inline-flex", alignItems:"center", justifyContent:"center", gap:6,
    transform: pressed ? "scale(0.97)" : hov && !disabled ? "scale(1.02)" : "scale(1)",
    letterSpacing:-0.1,
    ...style,
  };
  const handlers = {
    onMouseEnter:() => setHov(true), onMouseLeave:() => { setHov(false); setPressed(false); },
    onMouseDown:() => setPressed(true), onMouseUp:() => setPressed(false),
  };
  if (variant === "primary") return (
    <button onClick={!disabled?onClick:undefined} disabled={disabled} {...handlers}
      style={{ ...base, background:disabled?C.orangeMid:`linear-gradient(135deg,${C.orange},${C.orange2})`, color:"#fff",
        boxShadow:disabled?"none":hov?`0 4px 14px ${C.orange}40`:`0 2px 8px ${C.orange}28` }}>{children}</button>
  );
  if (variant === "ghost") return (
    <button onClick={!disabled?onClick:undefined} disabled={disabled} {...handlers}
      style={{ ...base, background:hov?"#F4F4F5":"transparent", color:C.sub, border:`1.5px solid ${C.border}` }}>{children}</button>
  );
  if (variant === "danger") return (
    <button onClick={!disabled?onClick:undefined} disabled={disabled} {...handlers}
      style={{ ...base, background:hov?C.dangerBg:"#FEF2F2", color:C.danger, border:`1.5px solid ${C.dangerBdr}` }}>{children}</button>
  );
  if (variant === "outline-orange") return (
    <button onClick={!disabled?onClick:undefined} disabled={disabled} {...handlers}
      style={{ ...base, background:hov?C.orangeLight:"transparent", color:C.orange, border:`1.5px solid ${C.orange}` }}>{children}</button>
  );
  return <button onClick={onClick} {...handlers} style={base}>{children}</button>;
}

// ─── LOGO ─────────────────────────────────────────────────────────────────────
function AppLogo({ collapsed }) {
  return (
    <div style={{ display:"flex", alignItems:"center", gap:10 }}>
      <div style={{
        width:36, height:36, borderRadius:10, flexShrink:0,
        background:`linear-gradient(135deg, ${C.orange}, ${C.orange2})`,
        display:"flex", alignItems:"center", justifyContent:"center",
        boxShadow:`0 3px 12px ${C.orange}40`,
      }}>
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <circle cx="7" cy="5.5" r="2.4" fill="white" opacity="0.95"/>
          <path d="M3 15 C3 10.8 4.8 9.2 7 9.2 C9.2 9.2 11 10.8 11 15 L11 19 L3 19 Z" fill="white" opacity="0.85"/>
          <circle cx="15.5" cy="7" r="1.7" fill="white" opacity="0.95"/>
          <path d="M12.5 15 C12.5 11.8 13.9 10.6 15.5 10.6 C17.1 10.6 18.5 11.8 18.5 15 L18.5 19 L12.5 19 Z" fill="white" opacity="0.85"/>
          <path d="M16.5 3 Q18.5 1.5 19.5 3.5 Q17.5 5 16.5 3Z" fill="white" opacity="0.65"/>
        </svg>
      </div>
      {!collapsed && (
        <div>
          <div style={{ fontSize:13.5, fontWeight:800, color:C.text, lineHeight:1.2, letterSpacing:-0.3 }}>Anganwadi</div>
          <div style={{ fontSize:9.5, color:C.muted, fontWeight:500, letterSpacing:0.3, textTransform:"uppercase" }}>Supervisor</div>
        </div>
      )}
    </div>
  );
}

// ─── ICONS ────────────────────────────────────────────────────────────────────
const Ico = {
  Grid:     () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>,
  Users:    () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
  UserPlus: () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="16" y1="11" x2="22" y2="11"/></svg>,
  Bar:      () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>,
  Brief:    () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>,
  Bell:     () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>,
  ChevL:    () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"/></svg>,
  ChevR:    () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg>,
  Check:    () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>,
  Logout:   () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>,
  Calendar: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
  Edit:     () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>,
  Menu:     () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>,
  Close:    () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
  Sun:      () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>,
  Search:   () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
};

// ─── NAV ITEM ─────────────────────────────────────────────────────────────────
function NavItem({ IconComp, label, active, onClick, collapsed }) {
  const [hover, setHover] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        width:"100%", display:"flex", alignItems:"center", gap:10,
        padding: collapsed ? "9px 0" : "9px 12px",
        justifyContent: collapsed ? "center" : "flex-start",
        borderRadius:10, border:"none", cursor:"pointer", marginBottom:2,
        background: active ? C.orangeLight : hover ? C.borderSoft : "transparent",
        color: active ? C.orange : hover ? C.textSec : C.sub,
        fontWeight: active ? 700 : 500, fontSize:13,
        transition:"all 0.15s ease",
        position:"relative",
      }}>
      {active && !collapsed && (
        <div style={{ position:"absolute", left:0, top:"25%", height:"50%", width:3, borderRadius:2, background:C.orange }} />
      )}
      <div style={{ width:16, height:16, flexShrink:0, display:"flex", alignItems:"center", justifyContent:"center" }}>
        <IconComp />
      </div>
      {!collapsed && <span style={{ fontSize:13, whiteSpace:"nowrap" }}>{label}</span>}
    </button>
  );
}

// ─── LOGIN SCREEN (fully redesigned) ─────────────────────────────────────────
function LoginScreen({ onLogin, t }) {
  const [mode, setMode]         = useState("signin"); // "signin" | "signup"
  const [email, setEmail]       = useState("");
  const [pass, setPass]         = useState("");
  const [name, setName]         = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [error, setError]       = useState("");
  const [busy, setBusy]         = useState(false);
  const [showPass, setShowPass] = useState(false);

  const switchMode = (m) => { setMode(m); setError(""); setEmail(""); setPass(""); setName(""); setConfirmPass(""); };

  const submit = () => {
    setError("");
    if (mode === "signin") {
      if (email === "supervisor@anganwadi.gov.in" && pass === "admin123") {
        setBusy(true);
        setTimeout(() => onLogin({ name:"Khushi Sharma", email, role:"Supervisor", phone:"+91 98765 43210", territory:"10 Centres (Ward 1 – Ward 10)" }), 800);
      } else setError(t.loginError);
    } else {
      // Sign-up: in this demo, registrations aren't permitted
      setError(t.signupError);
    }
  };

  const handleKeyDown = e => { if (e.key === "Enter") submit(); };

  const stats = [
    { num:"12", label:"Active Centres" },
    { num:"230", label:"Children Tracked" },
    { num:"8", label:"Field Workers" },
  ];

  const features = [
    { icon:"📊", label:"Live Dashboard", desc:"Real-time centre overview" },
    { icon:"🤖", label:"AI Support", desc:"Instant guidance for workers" },
    { icon:"📅", label:"Weekly Plans", desc:"Supervisor-approved schedules" },
  ];

  return (
    <div style={{ minHeight:"100vh", width:"100%", display:"flex", fontFamily:"'Plus Jakarta Sans', system-ui, sans-serif", overflow:"hidden" }}>
      <style>{`html,body,#root{margin:0;padding:0;width:100%;height:100%;overflow:hidden;}*{box-sizing:border-box;}`}</style>

      {/* ── LEFT BRAND PANEL ── */}
      <div className="login-brand" style={{
        width:"46%", minWidth:320,
        background:`linear-gradient(160deg, #92400E 0%, #C2410C 30%, ${C.orange} 65%, #FDBA74 100%)`,
        display:"flex", flexDirection:"column", justifyContent:"space-between",
        padding:"40px 44px 40px", position:"relative", overflow:"hidden",
      }}>
        {/* Decorative circles */}
        <div style={{ position:"absolute", top:-80, right:-80, width:300, height:300, borderRadius:"50%", background:"rgba(255,255,255,0.06)", pointerEvents:"none" }} />
        <div style={{ position:"absolute", bottom:-60, left:-60, width:220, height:220, borderRadius:"50%", background:"rgba(255,255,255,0.05)", pointerEvents:"none" }} />
        <div style={{ position:"absolute", top:"38%", right:-30, width:130, height:130, borderRadius:"50%", background:"rgba(255,255,255,0.04)", pointerEvents:"none" }} />

        {/* Top: Logo */}
        <div style={{ display:"flex", alignItems:"center", gap:12 }}>
          <div style={{
            width:44, height:44, borderRadius:13, flexShrink:0,
            background:"rgba(255,255,255,0.18)", border:"1px solid rgba(255,255,255,0.28)",
            display:"flex", alignItems:"center", justifyContent:"center", backdropFilter:"blur(10px)",
          }}>
            <svg width="26" height="26" viewBox="0 0 22 22" fill="none">
              <circle cx="7" cy="5.5" r="2.4" fill="white" opacity="0.95"/>
              <path d="M3 15 C3 10.8 4.8 9.2 7 9.2 C9.2 9.2 11 10.8 11 15 L11 19 L3 19 Z" fill="white" opacity="0.85"/>
              <circle cx="15.5" cy="7" r="1.7" fill="white" opacity="0.95"/>
              <path d="M12.5 15 C12.5 11.8 13.9 10.6 15.5 10.6 C17.1 10.6 18.5 11.8 18.5 15 L18.5 19 L12.5 19 Z" fill="white" opacity="0.85"/>
            </svg>
          </div>
          <div>
            <div style={{ color:"#fff", fontWeight:800, fontSize:17, letterSpacing:-0.5, lineHeight:1.1 }}>Anganwadi</div>
            <div style={{ color:"rgba(255,255,255,0.62)", fontSize:11, fontWeight:400, marginTop:2 }}>Ministry of Women &amp; Child Development</div>
          </div>
        </div>

        {/* Middle: Hero copy */}
        <div style={{ flex:1, display:"flex", flexDirection:"column", justifyContent:"center", padding:"36px 0 28px" }}>
          <h1 style={{ margin:"0 0 14px", fontSize:36, fontWeight:800, color:"#fff", lineHeight:1.12, letterSpacing:-1 }}>
            Empowering<br/>communities,<br/>one centre<br/>at a time.
          </h1>
          <p style={{ margin:"0 0 32px", fontSize:14.5, color:"rgba(255,255,255,0.78)", lineHeight:1.7, fontWeight:400, maxWidth:340 }}>
            Real-time AI support for Anganwadi supervisors across all blocks and sectors.
          </p>

          {/* Stats row */}
          <div style={{ display:"flex", gap:32, marginBottom:32 }}>
            {stats.map(s => (
              <div key={s.label}>
                <div style={{ fontSize:28, fontWeight:800, color:"#fff", letterSpacing:-0.8, lineHeight:1 }}>{s.num}</div>
                <div style={{ fontSize:11, color:"rgba(255,255,255,0.62)", fontWeight:400, marginTop:5, lineHeight:1.3 }}>{s.label}</div>
              </div>
            ))}
          </div>

          <div style={{ height:1, background:"rgba(255,255,255,0.15)", marginBottom:24 }} />

          {/* Feature cards */}
          <div style={{ display:"flex", flexDirection:"column", gap:9 }}>
            {features.map((f, i) => (
              <div key={i} style={{
                display:"flex", alignItems:"center", gap:12,
                background:"rgba(255,255,255,0.10)", borderRadius:12,
                padding:"11px 14px", border:"1px solid rgba(255,255,255,0.14)",
                backdropFilter:"blur(6px)",
              }}>
                <span style={{ fontSize:18, lineHeight:1 }}>{f.icon}</span>
                <div>
                  <div style={{ color:"#fff", fontSize:13, fontWeight:600, lineHeight:1 }}>{f.label}</div>
                  <div style={{ color:"rgba(255,255,255,0.60)", fontSize:11, marginTop:3 }}>{f.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom: trust badge */}
        <div style={{ display:"flex", alignItems:"center", gap:8 }}>
          <div style={{ width:6, height:6, borderRadius:"50%", background:"#4ADE80" }} />
          <span style={{ fontSize:11.5, color:"rgba(255,255,255,0.60)", fontWeight:400 }}>Secure government portal · SSL encrypted</span>
        </div>
      </div>

      {/* ── RIGHT FORM PANEL ── */}
      <div style={{ flex:1, background:"#fff", display:"flex", alignItems:"center", justifyContent:"center", padding:"40px 28px" }}>
        <div style={{ width:"100%", maxWidth:380 }}>

          {/* Mode switcher tabs */}
          <div style={{
            display:"flex", background:C.surface, borderRadius:12, padding:4,
            border:`1px solid ${C.border}`, marginBottom:28, gap:4,
          }}>
            {[["signin","Sign In"],["signup","Sign Up"]].map(([id, label]) => (
              <button key={id} onClick={() => switchMode(id)} style={{
                flex:1, padding:"9px 0", borderRadius:9, border:"none",
                background:mode===id?"#fff":"transparent",
                color:mode===id ? C.orange : C.muted,
                fontWeight:mode===id ? 700 : 400,
                fontSize:13.5, cursor:"pointer",
                boxShadow:mode===id?"0 1px 4px rgba(0,0,0,0.08)":"none",
                transition:"all 0.15s", fontFamily:"inherit",
              }}>{label}</button>
            ))}
          </div>

          {/* Heading */}
          <div style={{ marginBottom:24 }}>
            <h2 style={{ margin:"0 0 6px", fontSize:24, fontWeight:800, color:C.text, letterSpacing:-0.6 }}>
              {mode === "signin" ? "Welcome back" : "Create account"}
            </h2>
            <p style={{ margin:0, fontSize:13.5, color:C.muted, fontWeight:400 }}>
              {mode === "signin"
                ? "Sign in to your supervisor account"
                : "Register as an Anganwadi supervisor"}
            </p>
          </div>

          {/* Form fields */}
          <div onKeyDown={handleKeyDown}>
            {mode === "signup" && (
              <Field label="Full Name" value={name} onChange={setName} placeholder="e.g. Priya Sharma" />
            )}
            <Field label={t.loginEmail} value={email} onChange={setEmail} type="email" placeholder="supervisor@anganwadi.gov.in" />
            <div style={{ position:"relative" }}>
              <Field label={t.loginPass} value={pass} onChange={setPass} type={showPass?"text":"password"} placeholder="••••••••" />
              <button onClick={() => setShowPass(v => !v)} style={{
                position:"absolute", right:12, top:31, background:"none", border:"none",
                cursor:"pointer", color:C.muted, fontSize:11.5, fontWeight:500, padding:"2px 4px",
              }}>
                {showPass ? "Hide" : "Show"}
              </button>
            </div>
            {mode === "signup" && (
              <Field label="Confirm Password" value={confirmPass} onChange={setConfirmPass} type="password" placeholder="••••••••" />
            )}
          </div>

          {/* Error */}
          {error && (
            <div style={{
              marginBottom:16, padding:"11px 14px", borderRadius:10,
              background:C.dangerBg, border:`1px solid ${C.dangerBdr}`,
              fontSize:12.5, color:C.danger, lineHeight:1.5,
            }}>
              {error}
            </div>
          )}

          {/* Submit */}
          <Btn onClick={submit} disabled={busy} style={{ width:"100%", padding:"13px", fontSize:14.5, fontWeight:700 }}>
            {busy ? (
              <span style={{ display:"flex", alignItems:"center", gap:8 }}>
                <span style={{ width:14, height:14, borderRadius:"50%", border:"2px solid rgba(255,255,255,0.4)", borderTopColor:"#fff", display:"inline-block", animation:"spin 0.8s linear infinite" }} />
                Signing in…
              </span>
            ) : (mode === "signin" ? "Sign In" : "Create Account")}
          </Btn>

          {/* Switch hint */}
          <div style={{ marginTop:16, textAlign:"center", fontSize:13, color:C.muted }}>
            {mode === "signin" ? "Don't have an account? " : "Already have an account? "}
            <button onClick={() => switchMode(mode === "signin" ? "signup" : "signin")} style={{
              background:"none", border:"none", cursor:"pointer",
              color:C.orange, fontWeight:600, fontSize:13, fontFamily:"inherit", padding:0,
            }}>
              {mode === "signin" ? "Sign Up" : "Sign In"}
            </button>
          </div>

          {/* Demo credentials — only on sign-in */}
          {mode === "signin" && (
            <div style={{
              marginTop:20, padding:"14px 16px", borderRadius:12,
              background:C.surface, border:`1px solid ${C.border}`,
            }}>
              <div style={{ fontSize:10.5, color:C.muted, fontWeight:600, letterSpacing:0.6, marginBottom:6, textTransform:"uppercase" }}>Demo Credentials</div>
              <div style={{ fontSize:13, color:C.sub, marginBottom:2 }}>supervisor@anganwadi.gov.in</div>
              <div style={{ fontSize:13, color:C.sub }}>admin123</div>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&display=swap');
        * { box-sizing: border-box; }
        @keyframes fadeUp    { from{opacity:0;transform:translateY(10px)} to{opacity:1;transform:translateY(0)} }
        @keyframes spin      { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        @media (max-width: 760px) { .login-brand { display: none !important; } }
      `}</style>
    </div>
  );
}

// ─── WORKER PANEL ─────────────────────────────────────────────────────────────
function WorkerPanel({ worker, onClose, t, isSupervisor = true }) {
  const [tab, setTab] = useState("overview");
  const [editSched, setEditSched] = useState(false);
  const [schedule, setSchedule] = useState([
    { day:"Mon", date:"Apr 14", activity:"Colour sorting with natural objects", nutrition:"Groundnuts & jaggery", status:"approved" },
    { day:"Tue", date:"Apr 15", activity:"Rhyme time + clay modelling",          nutrition:"Seasonal vegetable soup",  status:"approved" },
    { day:"Wed", date:"Apr 16", activity:"Movement-based outdoor play",           nutrition:"Lentil soup & rice",       status:"pending"  },
    { day:"Thu", date:"Apr 17", activity:"Story time + drawing",                  nutrition:"Banana & milk porridge",   status:"pending"  },
    { day:"Fri", date:"Apr 18", activity:"Shape & pattern recognition",            nutrition:"Egg or legume portion",    status:"pending"  },
  ]);
  const [schedDraft, setSchedDraft] = useState(() => schedule.map(r => ({...r})));

  if (!worker) return null;
  const sc = statusSty(worker.status);
  const slabel = worker.status === "Active" ? t.active : worker.status === "On Leave" ? t.onLeave : t.inactive;

  const startEdit = () => { setSchedDraft(schedule.map(r => ({...r}))); setEditSched(true); };
  const saveEdit = () => { setSchedule(schedDraft); setEditSched(false); };
  const approveDay = idx => setSchedule(s => s.map((r,i) => i===idx ? {...r, status:"approved"} : r));
  const approveAll = () => setSchedule(s => s.map(r => ({...r, status:"approved"})));

  return (
    <>
      <div onClick={onClose} style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.22)", zIndex:150, backdropFilter:"blur(2px)" }} />
      <div style={{
        position:"fixed", top:0, right:0, width:440, height:"100vh",
        background:"#fff", borderLeft:`1px solid ${C.border}`,
        boxShadow:"-8px 0 40px rgba(0,0,0,0.08)", zIndex:151,
        display:"flex", flexDirection:"column", overflowY:"auto",
        animation:"slideIn 0.24s cubic-bezier(0.4,0,0.2,1)",
      }} className="worker-panel">
        {/* Header */}
        <div style={{ padding:"18px 20px 14px", borderBottom:`1px solid ${C.borderSoft}` }}>
          {/* FIX: avatar + name aligned with gap:10, no overflow */}
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:12 }}>
            <div style={{ display:"flex", alignItems:"center", gap:10, minWidth:0 }}>
              <Avatar name={worker.name} size={42} />
              <div style={{ minWidth:0 }}>
                <div style={{ fontSize:14.5, fontWeight:700, color:C.text, letterSpacing:-0.3, whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{worker.name}</div>
                <div style={{ fontSize:11.5, color:C.muted, marginTop:2 }}>{worker.centre} · {worker.area}</div>
              </div>
            </div>
            <div style={{ display:"flex", gap:8, alignItems:"center", flexShrink:0, marginLeft:8 }}>
              <Badge label={slabel} color={sc.color} bg={sc.bg} />
              <button onClick={onClose} style={{ width:28, height:28, borderRadius:"50%", border:`1px solid ${C.border}`, background:"#fff", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", color:C.sub, transition:"all 0.15s", flexShrink:0 }}
                onMouseEnter={e => { e.currentTarget.style.background=C.borderSoft; }}
                onMouseLeave={e => { e.currentTarget.style.background="#fff"; }}>
                <Ico.Close />
              </button>
            </div>
          </div>
          {/* Tabs */}
          <div style={{ display:"flex", background:C.surface, borderRadius:10, padding:3, gap:2 }}>
            {[["overview",t.tab_overview],["calls",`${t.tab_aiCalls} (3)`],["msgs",t.tab_parentMsgs]].map(([id,label]) => (
              <button key={id} onClick={() => setTab(id)} style={{
                flex:1, padding:"7px 4px", borderRadius:8, border:"none",
                background:tab===id?"#fff":"transparent",
                color:tab===id?C.orange:C.sub, fontWeight:tab===id?600:400, fontSize:12,
                cursor:"pointer", boxShadow:tab===id?"0 1px 4px rgba(0,0,0,0.07)":"none",
                transition:"all 0.15s", fontFamily:"inherit",
              }}>{label}</button>
            ))}
          </div>
        </div>

        {/* Tab content */}
        <div style={{ padding:"16px 20px", flex:1 }}>
          {tab === "overview" && (
            <>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:10, marginBottom:16 }}>
                {[[t.col_children,"28"],[t.col_visitsWk,worker.visits],[t.col_alertsL,"2"]].map(([label,val]) => (
                  <div key={label} style={{ textAlign:"center", background:C.surface, border:`1px solid ${C.borderSoft}`, borderRadius:10, padding:"12px 6px" }}>
                    <div style={{ fontSize:22, fontWeight:700, color:C.text }}>{val}</div>
                    <div style={{ fontSize:10, color:C.muted, fontWeight:500, marginTop:2 }}>{label}</div>
                  </div>
                ))}
              </div>
              <div style={{ marginBottom:14 }}>
                <div style={{ fontSize:10, fontWeight:600, color:C.muted, letterSpacing:0.8, marginBottom:7, textTransform:"uppercase" }}>{t.mainIssues}</div>
                <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
                  <Badge label={worker.issue} {...issueSty(worker.issue)} />
                  <Badge label="Child engagement" color="#7C3AED" bg="#F5F3FF" />
                </div>
              </div>
              <div style={{ background:C.warnBg, border:`1px solid ${C.warnBdr}`, borderRadius:10, padding:"12px 14px", marginBottom:14 }}>
                <div style={{ fontSize:10, fontWeight:600, color:C.warn, letterSpacing:0.8, marginBottom:4, textTransform:"uppercase" }}>{t.supervisorAction}</div>
                <div style={{ fontSize:13, color:C.text, lineHeight:1.5 }}>Assign activity planning training workshop next week.</div>
              </div>
              <div style={{ marginBottom:6 }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:10 }}>
                  <div>
                    <div style={{ fontSize:12, fontWeight:600, color:C.text }}>{t.weeklySchedule}</div>
                    <div style={{ fontSize:10.5, color:C.muted, marginTop:1 }}>Apr 14 – Apr 18, 2026</div>
                  </div>
                  <div style={{ display:"flex", gap:6 }}>
                    {!editSched && isSupervisor && (
                      <>
                        <button onClick={approveAll}
                          style={{ padding:"5px 10px", borderRadius:7, border:`1px solid ${C.successBdr}`, background:C.successBg, color:C.success, fontSize:11, fontWeight:500, cursor:"pointer", transition:"all 0.15s", fontFamily:"inherit" }}>
                          {t.approveAll}
                        </button>
                        <button onClick={startEdit}
                          style={{ padding:"5px 10px", borderRadius:7, border:`1px solid ${C.border}`, background:"#fff", color:C.sub, fontSize:11, fontWeight:500, cursor:"pointer", display:"flex", alignItems:"center", gap:5, transition:"all 0.15s", fontFamily:"inherit" }}>
                          <Ico.Edit /> {t.editSchedule}
                        </button>
                      </>
                    )}
                    {editSched && (
                      <>
                        <button onClick={() => setEditSched(false)}
                          style={{ padding:"5px 10px", borderRadius:7, border:`1px solid ${C.border}`, background:"#fff", color:C.sub, fontSize:11, fontWeight:500, cursor:"pointer", fontFamily:"inherit" }}>
                          Cancel
                        </button>
                        <button onClick={saveEdit}
                          style={{ padding:"5px 14px", borderRadius:7, border:"none", background:`linear-gradient(135deg,${C.orange},${C.orange2})`, color:"#fff", fontSize:11, fontWeight:500, cursor:"pointer", fontFamily:"inherit" }}>
                          {t.saveSchedule}
                        </button>
                      </>
                    )}
                  </div>
                </div>
                <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
                  {(editSched ? schedDraft : schedule).map((row, idx) => {
                    const isApproved = row.status === "approved";
                    return (
                      <div key={row.day} style={{
                        border:`1px solid ${isApproved ? C.successBdr : C.warnBdr}`,
                        borderRadius:10, padding:"10px 12px",
                        background: isApproved ? C.successBg : C.warnBg,
                      }}>
                        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:editSched ? 8 : 5 }}>
                          <div style={{ display:"flex", alignItems:"center", gap:7 }}>
                            <span style={{ fontSize:11, fontWeight:600, color:isApproved?C.success:C.warn, minWidth:28 }}>{row.day}</span>
                            <span style={{ fontSize:10.5, color:C.muted }}>{row.date}</span>
                          </div>
                          <div style={{ display:"flex", alignItems:"center", gap:6 }}>
                            <span style={{ fontSize:10, fontWeight:500, color:isApproved?C.success:C.warn, padding:"2px 7px", borderRadius:20, background:"rgba(255,255,255,0.6)" }}>
                              {isApproved ? t.approved : t.pendingApproval}
                            </span>
                            {!editSched && !isApproved && isSupervisor && (
                              <button onClick={() => approveDay(idx)}
                                style={{ padding:"2px 9px", borderRadius:6, border:`1px solid ${C.successBdr}`, background:C.successBg, color:C.success, fontSize:10, fontWeight:500, cursor:"pointer", fontFamily:"inherit" }}>
                                Approve
                              </button>
                            )}
                          </div>
                        </div>
                        {editSched ? (
                          <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
                            <input value={schedDraft[idx].activity}
                              onChange={e => { const d=[...schedDraft]; d[idx]={...d[idx],activity:e.target.value}; setSchedDraft(d); }}
                              placeholder="Activity for the day..."
                              style={{ fontSize:12.5, padding:"7px 10px", borderRadius:8, border:`1.5px solid ${C.border}`, outline:"none", background:"#fff", width:"100%", color:C.text, fontFamily:"inherit" }} />
                            <input value={schedDraft[idx].nutrition}
                              onChange={e => { const d=[...schedDraft]; d[idx]={...d[idx],nutrition:e.target.value}; setSchedDraft(d); }}
                              placeholder="Nutrition for the day..."
                              style={{ fontSize:12.5, padding:"7px 10px", borderRadius:8, border:`1.5px solid ${C.border}`, outline:"none", background:"#fff", width:"100%", color:C.text, fontFamily:"inherit" }} />
                          </div>
                        ) : (
                          <>
                            <div style={{ display:"flex", gap:6, alignItems:"baseline" }}>
                              <span style={{ fontSize:10, fontWeight:600, color:C.sub, minWidth:52, textTransform:"uppercase", letterSpacing:0.4 }}>Activity</span>
                              <span style={{ fontSize:12, color:C.text }}>{row.activity}</span>
                            </div>
                            <div style={{ display:"flex", gap:6, alignItems:"baseline", marginTop:3 }}>
                              <span style={{ fontSize:10, fontWeight:600, color:C.sub, minWidth:52, textTransform:"uppercase", letterSpacing:0.4 }}>Nutrition</span>
                              <span style={{ fontSize:12, color:C.text }}>{row.nutrition}</span>
                            </div>
                          </>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </>
          )}

          {tab === "calls" && (
            <>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
                <span style={{ fontSize:14, fontWeight:600, color:C.text }}>{t.aiHistory}</span>
                <span style={{ fontSize:11, color:C.muted }}>3 {t.callsRecorded}</span>
              </div>
              {AI_CALLS.map((c,i) => (
                <div key={i} style={{ marginBottom:18 }}>
                  <div style={{ fontSize:10, fontWeight:600, color:C.orange, letterSpacing:1, marginBottom:6, textTransform:"uppercase" }}>{c.date}</div>
                  <div style={{ fontSize:13, fontWeight:500, color:C.text, marginBottom:7 }}>"{c.q}"</div>
                  <div style={{ background:C.surface, border:`1px solid ${C.border}`, borderRadius:10, padding:"10px 14px" }}>
                    <div style={{ fontSize:12.5, color:C.sub, lineHeight:1.6 }}>{c.a}</div>
                  </div>
                </div>
              ))}
            </>
          )}

          {tab === "msgs" && (
            <>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
                <span style={{ fontSize:14, fontWeight:600, color:C.text }}>{t.parentMessages}</span>
                <span style={{ fontSize:11, color:C.muted }}>2 {t.updatesSent}</span>
              </div>
              {[
                { type:"LEARNING",  date:"APR 11", status:"Pending", text:"Today your child learned to identify 5 colours using leaves and stones." },
                { type:"NUTRITION", date:"APR 10", status:"Sent",    text:"Nutrition tip: Add lentil soup at lunchtime for healthy protein." },
              ].map((m,i) => (
                <div key={i} style={{ border:`1px solid ${C.border}`, borderRadius:10, padding:"12px 14px", marginBottom:10 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:8 }}>
                    <Badge label={m.type} color={m.type==="LEARNING"?C.info:C.success} bg={m.type==="LEARNING"?C.infoBg:C.successBg} />
                    <div style={{ display:"flex", gap:7, alignItems:"center" }}>
                      <span style={{ fontSize:11, color:C.muted }}>{m.date}</span>
                      <Badge label={m.status} color={m.status==="Pending"?C.warn:C.success} bg={m.status==="Pending"?C.warnBg:C.successBg} />
                    </div>
                  </div>
                  <div style={{ fontSize:13, color:C.text, lineHeight:1.5 }}>{m.text}</div>
                </div>
              ))}
            </>
          )}
        </div>
      </div>
    </>
  );
}

// ─── NOTIFICATIONS ────────────────────────────────────────────────────────────
function NotifPanel({ onClose, notifs, t }) {
  return (
    <div style={{ position:"absolute", top:48, right:0, width:300, background:"#fff", border:`1px solid ${C.border}`, borderRadius:14, boxShadow:"0 8px 30px rgba(0,0,0,0.10)", zIndex:300, overflow:"hidden", animation:"fadeDown 0.18s ease" }}>
      <div style={{ padding:"12px 16px", borderBottom:`1px solid ${C.borderSoft}`, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
        <span style={{ fontWeight:600, fontSize:13, color:C.text }}>{t.notifications}</span>
        <button onClick={onClose} style={{ background:"none", border:"none", cursor:"pointer", color:C.orange, fontSize:12, fontWeight:500, fontFamily:"inherit" }}>{t.clearAll}</button>
      </div>
      {notifs.map((n,i) => (
        <div key={i} style={{ padding:"11px 16px", borderBottom:i<notifs.length-1?`1px solid ${C.borderSoft}`:"none", display:"flex", gap:10, alignItems:"flex-start", transition:"background 0.1s" }}
          onMouseEnter={e => e.currentTarget.style.background=C.surface}
          onMouseLeave={e => e.currentTarget.style.background=""}>
          <div style={{ width:7, height:7, borderRadius:"50%", background:n.dot, marginTop:5, flexShrink:0 }} />
          <div>
            <div style={{ fontSize:12.5, color:C.text, lineHeight:1.4 }}>{n.text}</div>
            <div style={{ fontSize:10.5, color:C.muted, marginTop:2 }}>{n.time}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── USER MENU ────────────────────────────────────────────────────────────────
function UserMenu({ onProfile, onLogout, t }) {
  return (
    <div style={{ position:"absolute", top:48, right:0, width:170, background:"#fff", border:`1px solid ${C.border}`, borderRadius:12, boxShadow:"0 6px 20px rgba(0,0,0,0.08)", zIndex:300, overflow:"hidden", animation:"fadeDown 0.18s ease" }}>
      {[{ label:t.viewProfile, action:onProfile }, { label:t.logout, action:onLogout, danger:true }].map((item,i) => (
        <button key={item.label} onClick={item.action}
          onMouseEnter={e => e.currentTarget.style.background = C.surface}
          onMouseLeave={e => e.currentTarget.style.background = "none"}
          style={{ width:"100%", padding:"10px 16px", textAlign:"left", border:"none", background:"none", cursor:"pointer", fontSize:13, fontWeight:400, color:item.danger?C.danger:C.text, borderBottom:i===0?`1px solid ${C.borderSoft}`:"none", transition:"background 0.1s", fontFamily:"inherit" }}>
          {item.label}
        </button>
      ))}
    </div>
  );
}

// ─── PROFILE MODAL (FIXED: avatar no longer clips out of header) ──────────────
function ProfileModal({ user, onClose, onSave, t }) {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name:user.name, email:user.email, phone:user.phone });
  const [saved, setSaved] = useState(false);

  const doSave = () => { onSave(form); setSaved(true); setEditing(false); setTimeout(() => setSaved(false), 2500); };

  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.30)", zIndex:400, display:"flex", alignItems:"center", justifyContent:"center", animation:"fadeIn 0.17s ease" }}
      onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={{ width:400, background:"#fff", borderRadius:20, overflow:"hidden", boxShadow:"0 20px 60px rgba(0,0,0,0.15)", animation:"scaleIn 0.2s ease" }}>

        {/* Orange header — taller so avatar sits fully inside */}
        <div style={{ height:88, background:`linear-gradient(135deg,${C.orange},${C.orange2})`, position:"relative", display:"flex", alignItems:"flex-end", padding:"0 24px 0" }}>
          <button onClick={onClose} style={{ position:"absolute", top:12, right:12, width:28, height:28, borderRadius:"50%", background:"rgba(255,255,255,0.22)", border:"none", cursor:"pointer", color:"#fff", display:"flex", alignItems:"center", justifyContent:"center" }}>
            <Ico.Close />
          </button>
          {/* Avatar sits fully inside the header, touching the bottom edge */}
          <div style={{ marginBottom:-24, position:"relative", zIndex:1 }}>
            <Avatar name={user.name} size={52} />
          </div>
        </div>

        <div style={{ padding:"32px 24px 24px" }}>
          {!editing ? (
            <>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:16 }}>
                <div>
                  <div style={{ fontSize:18, fontWeight:700, color:C.text, marginBottom:2 }}>{user.name}</div>
                  <div style={{ fontSize:12.5, color:C.muted }}>Anganwadi Supervisor</div>
                </div>
                {saved && <div style={{ display:"flex", alignItems:"center", gap:5, fontSize:12, color:C.success, fontWeight:500 }}><Ico.Check /> Saved</div>}
              </div>
              {[{ label:t.field_email2, val:user.email },{ label:t.field_phone2, val:user.phone },{ label:"Territory", val:user.territory }].map(f => (
                <div key={f.label} style={{ background:C.surface, border:`1px solid ${C.borderSoft}`, borderRadius:10, padding:"10px 14px", marginBottom:8 }}>
                  <div style={{ fontSize:9.5, fontWeight:600, color:C.muted, letterSpacing:0.6, marginBottom:3, textTransform:"uppercase" }}>{f.label}</div>
                  <div style={{ fontSize:13.5, color:C.text }}>{f.val}</div>
                </div>
              ))}
              <div style={{ display:"flex", gap:8, marginTop:18 }}>
                <Btn onClick={onClose} variant="ghost" style={{ flex:1 }}>Close</Btn>
                <Btn onClick={() => setEditing(true)} style={{ flex:1.5 }}>{t.editDetails}</Btn>
              </div>
            </>
          ) : (
            <>
              <div style={{ fontSize:14, fontWeight:600, color:C.text, marginBottom:16 }}>{t.editMode}</div>
              <Field label={t.field_fullName} value={form.name}  onChange={v => setForm(p=>({...p,name:v}))} />
              <Field label={t.field_email2}   value={form.email} onChange={v => setForm(p=>({...p,email:v}))} type="email" />
              <Field label={t.field_phone2}   value={form.phone} onChange={v => setForm(p=>({...p,phone:v}))} />
              <div style={{ display:"flex", gap:8, marginTop:6 }}>
                <Btn onClick={() => setEditing(false)} variant="ghost" style={{ flex:1 }}>{t.cancel}</Btn>
                <Btn onClick={doSave} style={{ flex:1.5 }}>{t.saveChanges}</Btn>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── LOGOUT CONFIRM ───────────────────────────────────────────────────────────
function LogoutConfirm({ onConfirm, onCancel, t }) {
  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.30)", zIndex:400, display:"flex", alignItems:"center", justifyContent:"center", animation:"fadeIn 0.17s ease" }}>
      <div style={{ width:320, background:"#fff", borderRadius:18, padding:"28px 24px", textAlign:"center", boxShadow:"0 20px 60px rgba(0,0,0,0.12)", animation:"scaleIn 0.2s ease" }}>
        <div style={{ width:44, height:44, borderRadius:12, background:C.dangerBg, display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 14px", color:C.danger }}><Ico.Logout /></div>
        <div style={{ fontSize:16, fontWeight:600, color:C.text, marginBottom:6 }}>{t.logoutConfirm}</div>
        <div style={{ fontSize:13, color:C.muted, marginBottom:22 }}>You will return to the login screen.</div>
        <div style={{ display:"flex", gap:10 }}>
          <Btn onClick={onCancel} variant="ghost" style={{ flex:1 }}>{t.no}</Btn>
          <Btn onClick={onConfirm} variant="danger" style={{ flex:1 }}>{t.yes}</Btn>
        </div>
      </div>
    </div>
  );
}

// ─── WORKERS TABLE ────────────────────────────────────────────────────────────
function WorkersTable({ workers, t, onRowClick, search="" }) {
  const filtered = workers.filter(w =>
    !search ||
    w.name.toLowerCase().includes(search.toLowerCase()) ||
    w.area.toLowerCase().includes(search.toLowerCase()) ||
    w.centre.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <div style={{ overflowX:"auto" }}>
      <table style={{ width:"100%", borderCollapse:"collapse" }}>
        <thead>
          <tr style={{ borderBottom:`1px solid ${C.borderSoft}` }}>
            {[t.col_worker, t.col_area, t.col_issue, t.col_status, t.col_visits].map(h => (
              <th key={h} style={{ fontSize:10, fontWeight:700, color:C.muted, letterSpacing:0.9, textAlign:"left", padding:"0 12px 9px 0", textTransform:"uppercase" }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {filtered.map((w,i) => (
            <tr key={w.id} onClick={() => onRowClick && onRowClick(w)}
              style={{ cursor:onRowClick?"pointer":"default", borderBottom:`1px solid ${C.borderSoft}` }}
              onMouseEnter={e => onRowClick && Array.from(e.currentTarget.cells).forEach(c => c.style.background = C.surface)}
              onMouseLeave={e => Array.from(e.currentTarget.cells).forEach(c => c.style.background = "")}>
              <td style={{ padding:"10px 12px 10px 0", transition:"background 0.1s" }}>
                {/* FIX: tight gap:8 between avatar and text */}
                <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                  <Avatar name={w.name} size={32} />
                  <div>
                    <div style={{ fontSize:13, fontWeight:500, color:C.text }}>{w.name}</div>
                    <div style={{ fontSize:11, color:C.muted }}>{w.centre}</div>
                  </div>
                </div>
              </td>
              <td style={{ fontSize:12, color:C.sub, paddingRight:12 }}>{w.area}</td>
              <td style={{ paddingRight:12 }}><Badge label={w.issue} {...issueSty(w.issue)} /></td>
              <td style={{ paddingRight:12 }}>{(() => { const sc=statusSty(w.status); const lb=w.status==="Active"?t.active:w.status==="On Leave"?t.onLeave:t.inactive; return <Badge label={lb} color={sc.color} bg={sc.bg} />; })()}</td>
              <td style={{ paddingRight:12 }}>
                <span style={{ fontSize:14, fontWeight:600, color:C.text }}>{w.visits}</span>
              </td>
            </tr>
          ))}
          {filtered.length === 0 && (
            <tr><td colSpan={5} style={{ padding:"28px 0", textAlign:"center", color:C.muted, fontSize:13 }}>{t.noWorkers}</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

// ─── GREETING BANNER ──────────────────────────────────────────────────────────
function GreetingBanner({ user, t }) {
  const h = new Date().getHours();
  const greeting = h < 12 ? t.greeting_morning : h < 17 ? t.greeting_afternoon : t.greeting_evening;
  const today = new Date().toLocaleDateString("en-IN", { weekday:"long", day:"numeric", month:"long", year:"numeric" });

  return (
    <div style={{
      background:`linear-gradient(130deg, #C2410C 0%, ${C.orange} 55%, #FDBA74 100%)`,
      borderRadius:18, padding:"20px 24px", marginBottom:18,
      display:"flex", justifyContent:"space-between", alignItems:"center",
      boxShadow:`0 6px 24px ${C.orange}30`, position:"relative", overflow:"hidden",
    }}>
      <div style={{ position:"absolute", right:-24, top:-24, width:140, height:140, borderRadius:"50%", background:"rgba(255,255,255,0.05)", pointerEvents:"none" }} />
      <div style={{ position:"absolute", right:52, bottom:-36, width:88, height:88, borderRadius:"50%", background:"rgba(255,255,255,0.05)", pointerEvents:"none" }} />
      <div style={{ position:"relative" }}>
        <div style={{ color:"rgba(255,255,255,0.75)", fontSize:12, fontWeight:500, marginBottom:3, display:"flex", alignItems:"center", gap:5 }}>
          <Ico.Sun /> {greeting}
        </div>
        <div style={{ color:"#fff", fontSize:20, fontWeight:800, letterSpacing:-0.5 }}>
          {greeting}, {user?.name?.split(" ")[0] || "Supervisor"} 👋
        </div>
        <div style={{ color:"rgba(255,255,255,0.70)", fontSize:11.5, marginTop:4, fontWeight:400 }}>{today}</div>
      </div>
      <div style={{ display:"flex", gap:18, position:"relative" }}>
        {[{ v:"8", l:"Workers Active" },{ v:"38", l:"Children Present" },{ v:"3", l:"Alerts" }].map(s => (
          <div key={s.l} style={{ textAlign:"center" }}>
            <div style={{ color:"#fff", fontSize:20, fontWeight:800, lineHeight:1, letterSpacing:-0.5 }}>{s.v}</div>
            <div style={{ color:"rgba(255,255,255,0.68)", fontSize:10, fontWeight:500, marginTop:3, textTransform:"uppercase", letterSpacing:0.5 }}>{s.l}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── PAGE: DASHBOARD ──────────────────────────────────────────────────────────
function DashboardPage({ workers, t, onWorkerClick, user }) {
  const activeCount = workers.filter(w => w.status === "Active").length;
  return (
    <div style={{ animation:"fadeUp 0.25s ease" }}>
      <GreetingBanner user={user} t={t} />
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:10, marginBottom:16 }} className="stats-grid">
        {[
          { num:workers.length, label:t.stat_totalWorkers, sub:`${activeCount} ${t.stat_active}`,   numColor:"#7C3AED", numBg:"#F5F3FF" },
          { num:35,             label:t.stat_visits,       sub:t.stat_allCentres,                   numColor:C.success, numBg:C.successBg },
          { num:230,            label:t.stat_children,     sub:t.stat_allAng,                        numColor:C.info,   numBg:C.infoBg },
          { num:3,              label:t.stat_alerts,       sub:t.stat_needAttention,                 numColor:C.danger, numBg:C.dangerBg },
        ].map((s,i) => (
          <Card key={s.label} style={{ padding:"16px 18px" }}>
            <div style={{ width:34, height:34, borderRadius:10, background:s.numBg, display:"flex", alignItems:"center", justifyContent:"center", marginBottom:10 }}>
              <span style={{ fontSize:13, fontWeight:800, color:s.numColor }}>{s.num}</span>
            </div>
            <div style={{ fontSize:22, fontWeight:800, color:C.text, letterSpacing:-1 }}>{s.num}</div>
            <div style={{ fontSize:12, color:C.sub, fontWeight:500, marginTop:3 }}>{s.label}</div>
            <div style={{ fontSize:10.5, color:C.muted, marginTop:2 }}>{s.sub}</div>
          </Card>
        ))}
      </div>

      <Card style={{ marginBottom:12, padding:18 }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:12 }}>
          <h2 style={{ margin:0, fontSize:13.5, fontWeight:700, color:C.text, letterSpacing:-0.2 }}>{t.liveAlerts}</h2>
          <span style={{ fontSize:11, fontWeight:600, color:C.danger }}>2 {t.highPriority}</span>
        </div>
        <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
          {ALERTS_DATA.map((a,i) => {
            const ss = sevSty(a.sev);
            return (
              <div key={a.id} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"11px 14px", borderRadius:10, background:ss.bg, border:`1px solid ${ss.bdr}` }}>
                <div style={{ display:"flex", gap:10, alignItems:"flex-start", flex:1 }}>
                  <div style={{ width:3, minHeight:32, background:ss.bar, borderRadius:2, flexShrink:0, marginTop:2 }} />
                  <div>
                    <div style={{ fontSize:13, color:C.text, lineHeight:1.4 }}>{a.msg}</div>
                    <div style={{ fontSize:11, color:C.muted, marginTop:2 }}>Action: {a.action}</div>
                  </div>
                </div>
                <Badge label={a.sev==="high"?t.high:a.sev==="medium"?t.medium:t.low} color={ss.color} bg="transparent" style={{ marginLeft:12 }} />
              </div>
            );
          })}
        </div>
      </Card>

      <Card style={{ marginBottom:12, padding:18 }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:12 }}>
          <h2 style={{ margin:0, fontSize:13.5, fontWeight:700, color:C.text, letterSpacing:-0.2 }}>{t.recentActivity}</h2>
          <span style={{ fontSize:11, color:C.muted }}>{t.clickRow}</span>
        </div>
        <WorkersTable workers={workers.slice(0,5)} t={t} onRowClick={onWorkerClick} />
      </Card>

      <Card style={{ padding:18 }}>
        <h2 style={{ margin:"0 0 3px", fontSize:13.5, fontWeight:700, color:C.text, letterSpacing:-0.2 }}>{t.recentParent}</h2>
        <p style={{ margin:"0 0 12px", fontSize:11.5, color:C.muted }}>{t.parentSub}</p>
        <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
          {PARENT_UPDATES.map((u,i) => {
            const ts = typeSty(u.type);
            return (
              <div key={i} style={{ display:"flex", gap:12, alignItems:"flex-start", paddingBottom:10, borderBottom:i<PARENT_UPDATES.length-1?`1px solid ${C.borderSoft}`:"none" }}>
                <Badge label={u.type} color={ts.color} bg={ts.bg} style={{ marginTop:1, flexShrink:0 }} />
                <div>
                  <div style={{ fontSize:13, color:C.text, lineHeight:1.45 }}>{u.text}</div>
                  <div style={{ fontSize:11, color:C.muted, marginTop:3 }}>{u.by} · {u.centre} · {u.date}</div>
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}

// ─── PAGE: WORKERS ────────────────────────────────────────────────────────────
function WorkersPage({ workers, t, onWorkerClick }) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const filtered = workers.filter(w =>
    (statusFilter === "All" || w.status === statusFilter) &&
    (!search || w.name.toLowerCase().includes(search.toLowerCase()) || w.area.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div style={{ animation:"fadeUp 0.25s ease" }}>
      <div style={{ marginBottom:16 }}>
        <h1 style={{ margin:0, fontSize:19, fontWeight:800, color:C.text, letterSpacing:-0.5 }}>{t.nav_workers}</h1>
        <p style={{ margin:"4px 0 0", fontSize:12.5, color:C.muted }}>{filtered.length} workers · {workers.filter(w=>w.status==="Active").length} active</p>
      </div>
      <Card style={{ padding:18 }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14, flexWrap:"wrap", gap:8 }}>
          <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
            {["All","Active","On Leave","Inactive"].map(s => (
              <button key={s} onClick={() => setStatusFilter(s)}
                style={{ padding:"6px 13px", borderRadius:8, border:`1.5px solid ${statusFilter===s?C.orange:C.border}`, background:statusFilter===s?C.orangeLight:"#fff", color:statusFilter===s?C.orange:C.sub, fontSize:12, fontWeight:statusFilter===s?600:400, cursor:"pointer", transition:"all 0.15s", fontFamily:"inherit" }}>
                {s}
              </button>
            ))}
          </div>
          {/* FIX: Search bar with matching background + icon */}
          <div style={{ position:"relative", display:"flex", alignItems:"center" }}>
            <div style={{ position:"absolute", left:11, color:C.muted, display:"flex", alignItems:"center", pointerEvents:"none" }}>
              <Ico.Search />
            </div>
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder={t.search}
              style={{
                padding:"8px 14px 8px 34px", borderRadius:10,
                border:`1.5px solid ${C.border}`, fontSize:12.5, color:C.text,
                outline:"none", width:220, transition:"border-color 0.15s",
                background:"#fff", fontFamily:"inherit",
              }}
              onFocus={e => { e.target.style.borderColor = C.orange; e.target.style.boxShadow = `0 0 0 3px ${C.orange}18`; }}
              onBlur={e => { e.target.style.borderColor = C.border; e.target.style.boxShadow = "none"; }}
            />
          </div>
        </div>
        <WorkersTable workers={filtered} t={t} onRowClick={onWorkerClick} />
      </Card>
    </div>
  );
}

// ─── PAGE: ADD WORKER ─────────────────────────────────────────────────────────
function AddWorkerPage({ t, onAdd }) {
  const blank = { name:"", phone:"", centre:"", area:"", email:"", issue:"Activity planning", status:"Active" };
  const [form, setForm] = useState(blank);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);
  const f = (key, val) => setForm(p => ({ ...p, [key]:val }));

  const validate = () => {
    const e = {};
    if (!form.name.trim())   e.name   = "Required";
    if (!form.phone.trim())  e.phone  = "Required";
    if (!form.centre.trim()) e.centre = "Required";
    if (!form.area.trim())   e.area   = "Required";
    setErrors(e);
    return !Object.keys(e).length;
  };

  const submit = () => {
    if (!validate()) return;
    onAdd({ ...form, id:"w"+Date.now(), visits:0 });
    setSuccess(true); setForm(blank); setErrors({});
    setTimeout(() => setSuccess(false), 3500);
  };

  return (
    <div style={{ animation:"fadeUp 0.25s ease" }}>
      <div style={{ marginBottom:16 }}>
        <h1 style={{ margin:0, fontSize:19, fontWeight:800, color:C.text, letterSpacing:-0.5 }}>{t.addWorker_title}</h1>
        <p style={{ margin:"4px 0 0", fontSize:12.5, color:C.muted }}>{t.addWorker_sub}</p>
      </div>
      {success && (
        <div style={{ marginBottom:16, padding:"12px 16px", borderRadius:10, background:C.successBg, border:`1px solid ${C.successBdr}`, display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ color:C.success }}><Ico.Check /></div>
          <span style={{ fontSize:13, color:C.success, fontWeight:500 }}>{t.workerAdded}</span>
        </div>
      )}
      <Card style={{ padding:22 }}>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"0 24px" }} className="form-grid">
          <div>
            <Field label={t.field_name}   value={form.name}   onChange={v=>f("name",v)}   placeholder="e.g. Seema Devi" error={errors.name} />
            <Field label={t.field_phone}  value={form.phone}  onChange={v=>f("phone",v)}  placeholder="+91 98000 00000" error={errors.phone} />
            <Field label={t.field_email}  value={form.email}  onChange={v=>f("email",v)}  type="email" placeholder="worker@anganwadi.gov.in" />
          </div>
          <div>
            <Field label={t.field_centre} value={form.centre} onChange={v=>f("centre",v)} placeholder="e.g. Centre 10A" error={errors.centre} />
            <Field label={t.field_area}   value={form.area}   onChange={v=>f("area",v)}   placeholder="e.g. Ward 10 – Sector A" error={errors.area} />
            <SelectField label={t.field_status} value={form.status} onChange={v=>f("status",v)} options={STATUS_OPTIONS} />
          </div>
        </div>
        <SelectField label={t.field_issue} value={form.issue} onChange={v=>f("issue",v)} options={ISSUE_OPTIONS} />
        <div style={{ display:"flex", gap:10, marginTop:8 }}>
          <Btn onClick={() => { setForm(blank); setErrors({}); }} variant="ghost">{t.cancel}</Btn>
          <Btn onClick={submit}>{t.saveWorker}</Btn>
        </div>
      </Card>
    </div>
  );
}

// ─── PAGE: INSIGHTS ───────────────────────────────────────────────────────────
function InsightsPage({ workers, t, onWorkerClick }) {
  const counts = workers.reduce((acc,w) => { acc[w.issue] = (acc[w.issue]||0)+1; return acc; }, {});
  const issueList = Object.entries(counts).sort((a,b) => b[1]-a[1]);
  const maxC = issueList[0]?.[1] || 1;
  const attnWorkers = workers.filter(w => w.visits <= 1 && w.status !== "On Leave");

  return (
    <div style={{ animation:"fadeUp 0.25s ease" }}>
      <div style={{ marginBottom:16 }}>
        <h1 style={{ margin:0, fontSize:19, fontWeight:800, color:C.text, letterSpacing:-0.5 }}>{t.insights_title}</h1>
        <p style={{ margin:"4px 0 0", fontSize:12.5, color:C.muted }}>Performance overview across all centres</p>
      </div>

      <Card style={{ marginBottom:12, padding:18 }}>
        <h2 style={{ margin:"0 0 3px", fontSize:13.5, fontWeight:700, color:C.text, letterSpacing:-0.2 }}>{t.mostActive}</h2>
        <p style={{ margin:"0 0 14px", fontSize:11.5, color:C.muted }}>{t.mostActiveSub}</p>
        {[{ name:"Anita Devi",    centre:"Centre 5D", calls:18 },{ name:"Nirmala Singh", centre:"Centre 1A", calls:14 },{ name:"Priya Sharma",  centre:"Centre 4B", calls:12 }].map((u,i) => (
          <div key={i} style={{ display:"flex", alignItems:"center", gap:10, marginBottom:12 }}>
            <span style={{ fontSize:11, fontWeight:600, color:C.muted, width:18 }}>#{i+1}</span>
            <Avatar name={u.name} size={34} />
            <div style={{ flex:1 }}>
              <div style={{ fontSize:13, fontWeight:500, color:C.text }}>{u.name}</div>
              <div style={{ fontSize:11, color:C.muted }}>{u.centre}</div>
            </div>
            <div style={{ display:"flex", alignItems:"center", gap:10 }}>
              <div style={{ width:90, height:5, background:C.borderSoft, borderRadius:10, overflow:"hidden" }}>
                <div style={{ width:`${(u.calls/20)*100}%`, height:"100%", background:`linear-gradient(90deg,${C.orange},${C.orange2})`, borderRadius:10 }} />
              </div>
              <span style={{ fontSize:13, fontWeight:600, color:C.orange, width:24, textAlign:"right" }}>{u.calls}</span>
              <span style={{ fontSize:10.5, color:C.muted }}>{t.aiCalls}</span>
            </div>
          </div>
        ))}
      </Card>

      <Card style={{ marginBottom:12, padding:18 }}>
        <h2 style={{ margin:"0 0 3px", fontSize:13.5, fontWeight:700, color:C.text, letterSpacing:-0.2 }}>{t.commonIssues}</h2>
        <p style={{ margin:"0 0 14px", fontSize:11.5, color:C.muted }}>{t.commonIssuesSub}</p>
        {issueList.map(([label,count],i) => (
          <div key={i} style={{ display:"flex", alignItems:"center", gap:12, marginBottom:10 }}>
            <span style={{ fontSize:12.5, color:C.sub, width:180, flexShrink:0 }}>{label}</span>
            <div style={{ flex:1, height:6, background:C.borderSoft, borderRadius:10, overflow:"hidden" }}>
              <div style={{ width:`${(count/maxC)*100}%`, height:"100%", background:`linear-gradient(90deg,${C.danger},${C.orange})`, borderRadius:10 }} />
            </div>
            <span style={{ fontSize:12, color:C.sub, width:44, textAlign:"right" }}>{count}/{workers.length}</span>
          </div>
        ))}
      </Card>

      {attnWorkers.length > 0 && (
        <Card style={{ padding:18, background:C.warnBg, border:`1px solid ${C.warnBdr}` }} hover={false}>
          <div style={{ fontSize:12.5, fontWeight:700, color:C.warn, marginBottom:10 }}>
            {attnWorkers.length} {t.needsAttn} (≤1 visit this week, not on leave)
          </div>
          {attnWorkers.map(w => (
            <div key={w.id} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"8px 0", borderBottom:`1px solid ${C.warnBdr}` }}>
              <span style={{ fontSize:13, color:C.text }}>{w.name} — {w.centre}</span>
              <button onClick={() => onWorkerClick && onWorkerClick(w)}
                style={{ fontSize:12, color:C.orange, fontWeight:600, background:"none", border:"none", cursor:"pointer", padding:"2px 0", textDecoration:"underline", textDecorationColor:`${C.orange}60`, fontFamily:"inherit" }}>
                {t.viewBtn} →
              </button>
            </div>
          ))}
        </Card>
      )}
    </div>
  );
}

// ─── PAGE: MY WORK ────────────────────────────────────────────────────────────
function MyWorkPage({ t }) {
  const h = new Date().getHours();
  const greeting = h < 12 ? t.greeting_morning : h < 17 ? t.greeting_afternoon : t.greeting_evening;
  const [att, setAtt] = useState({});
  const [attSaved, setAttSaved] = useState(false);
  const [activeAction, setActiveAction] = useState(null);

  const saveAtt = () => { setAttSaved(true); setTimeout(() => setAttSaved(false), 2500); };

  const actionModals = {
    "Add Child": { title:"Add Child Record", fields:[["Child Name",""], ["Age",""], ["Parent Name",""], ["Weight",""]] },
    "Nutrition Entry": { title:"Nutrition Entry", fields:[["Child Name",""], ["Meal Served",""], ["Notes",""]] },
    "Health Check": { title:"Health Check", fields:[["Child Name",""], ["Height",""], ["Weight",""], ["Observation",""]] },
  };

  return (
    <div style={{ animation:"fadeUp 0.25s ease" }}>
      <div style={{
        background:`linear-gradient(130deg, #C2410C 0%, ${C.orange} 60%, #FDBA74 100%)`,
        borderRadius:18, padding:"18px 22px", marginBottom:14,
        display:"flex", justifyContent:"space-between", alignItems:"center",
        boxShadow:`0 6px 24px ${C.orange}30`, position:"relative", overflow:"hidden",
      }}>
        <div style={{ position:"absolute", right:-20, top:-20, width:140, height:140, borderRadius:"50%", background:"rgba(255,255,255,0.05)", pointerEvents:"none" }} />
        <div style={{ position:"relative" }}>
          <div style={{ color:"rgba(255,255,255,0.8)", fontSize:12, fontWeight:400, marginBottom:4 }}>{greeting}, Anganwadi Worker</div>
          <div style={{ color:"#fff", fontSize:20, fontWeight:700, letterSpacing:-0.3 }}>Sector 7 — Dehradun</div>
          <div style={{ color:"rgba(255,255,255,0.75)", fontSize:12, marginTop:4 }}>Thursday, 16 April 2026 · 47 {t.enrolled}</div>
        </div>
        <div style={{ background:"rgba(255,255,255,0.15)", borderRadius:12, padding:"13px 18px", textAlign:"center", backdropFilter:"blur(5px)", border:"1px solid rgba(255,255,255,0.2)", position:"relative" }}>
          <div style={{ color:"#fff", fontSize:28, fontWeight:700, lineHeight:1 }}>38</div>
          <div style={{ color:"rgba(255,255,255,0.85)", fontSize:11, marginTop:3 }}>{t.todayAtt}</div>
        </div>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:10, marginBottom:14 }} className="stats-grid">
        {[
          { val:"47", label:t.totalChildren, sub:"+2 this month", color:C.orange },
          { val:"38", label:t.mealsServed,   sub:"Today",         color:C.success },
          { val:"58%", label:t.normalWeight, sub:"27 children",   color:C.info   },
          { val:"7",  label:t.needsAttention, sub:"MAM + SAM",    color:C.warn   },
        ].map(s => (
          <Card key={s.label} style={{ padding:"13px 14px" }}>
            <div style={{ fontSize:20, fontWeight:800, color:s.color, letterSpacing:-0.5 }}>{s.val}</div>
            <div style={{ fontSize:11.5, color:C.sub, fontWeight:500, marginTop:3 }}>{s.label}</div>
            <div style={{ fontSize:10.5, color:C.muted, marginTop:2 }}>{s.sub}</div>
          </Card>
        ))}
      </div>

      <Card style={{ padding:16, marginBottom:12 }}>
        <h3 style={{ margin:"0 0 13px", fontSize:13, fontWeight:600, color:C.text }}>{t.quickActions}</h3>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:9 }}>
          {[
            { label:t.act_addChild,   color:C.orange, icon:"👶" },
            { label:t.act_nutrition,  color:C.success, icon:"🥗" },
            { label:t.act_health,     color:C.danger,  icon:"🏥" },
            { label:t.act_attendance, color:C.info,    icon:"✓" },
          ].map(a => (
            <button key={a.label}
              onClick={() => setActiveAction(a.label)}
              onMouseEnter={e => { e.currentTarget.style.background=a.color+"18"; e.currentTarget.style.transform="translateY(-3px)"; }}
              onMouseLeave={e => { e.currentTarget.style.background=a.color+"0C"; e.currentTarget.style.transform=""; }}
              style={{ background:a.color+"0C", border:`1px solid ${a.color}22`, borderRadius:12, padding:"14px 8px", cursor:"pointer", textAlign:"center", transition:"all 0.18s ease", fontFamily:"inherit" }}>
              <div style={{ fontSize:20, marginBottom:5 }}>{a.icon}</div>
              <div style={{ fontSize:11, fontWeight:500, color:a.color, lineHeight:1.3 }}>{a.label}</div>
            </button>
          ))}
        </div>
      </Card>

      {activeAction && actionModals[activeAction] && (
        <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.25)", zIndex:300, display:"flex", alignItems:"center", justifyContent:"center" }}
          onClick={e => e.target===e.currentTarget && setActiveAction(null)}>
          <div style={{ width:360, background:"#fff", borderRadius:16, padding:"24px", boxShadow:"0 20px 60px rgba(0,0,0,0.12)" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:18 }}>
              <h3 style={{ margin:0, fontSize:15, fontWeight:600, color:C.text }}>{actionModals[activeAction].title}</h3>
              <button onClick={() => setActiveAction(null)} style={{ background:"none", border:"none", cursor:"pointer", color:C.muted, display:"flex" }}><Ico.Close /></button>
            </div>
            {actionModals[activeAction].fields.map(([label],i) => (
              <Field key={i} label={label} value="" onChange={()=>{}} />
            ))}
            <div style={{ display:"flex", gap:10, marginTop:6 }}>
              <Btn onClick={() => setActiveAction(null)} variant="ghost" style={{ flex:1 }}>Cancel</Btn>
              <Btn onClick={() => setActiveAction(null)} style={{ flex:2 }}>Save Record</Btn>
            </div>
          </div>
        </div>
      )}

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14, marginBottom:16 }} className="chart-grid">
        <Card style={{ padding:18 }}>
          <h3 style={{ margin:"0 0 3px", fontSize:13, fontWeight:600, color:C.text }}>{t.weeklyChart}</h3>
          <p style={{ margin:"0 0 12px", fontSize:11, color:C.muted }}>Attended vs enrolled</p>
          <ResponsiveContainer width="100%" height={145}>
            <BarChart data={WEEKLY_DATA} barGap={3}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.borderSoft} />
              <XAxis dataKey="day" tick={{ fontSize:10, fill:C.muted }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize:10, fill:C.muted }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius:10, border:`1px solid ${C.border}`, fontSize:11 }} />
              <Bar dataKey="attended" fill={C.orange}    radius={[4,4,0,0]} name="Attended" />
              <Bar dataKey="enrolled" fill={C.orangeMid} radius={[4,4,0,0]} name="Enrolled" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
        <Card style={{ padding:18 }}>
          <h3 style={{ margin:"0 0 12px", fontSize:13, fontWeight:600, color:C.text }}>{t.nutritionStatus}</h3>
          <div style={{ display:"flex", alignItems:"center", gap:14 }}>
            <PieChart width={110} height={110}>
              <Pie data={NUTRITION_DATA} cx={53} cy={53} innerRadius={30} outerRadius={50} dataKey="value" paddingAngle={3}>
                {NUTRITION_DATA.map((e,i) => <Cell key={i} fill={e.color} />)}
              </Pie>
            </PieChart>
            <div>
              {NUTRITION_DATA.map((n,i) => (
                <div key={i} style={{ display:"flex", alignItems:"center", gap:8, marginBottom:8 }}>
                  <div style={{ width:8, height:8, borderRadius:2, background:n.color, flexShrink:0 }} />
                  <span style={{ fontSize:12, color:C.sub }}>{n.name}</span>
                  <span style={{ fontSize:12, fontWeight:600, color:C.text, marginLeft:"auto", paddingLeft:8 }}>{n.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      <Card style={{ padding:18 }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14 }}>
          <h3 style={{ margin:0, fontSize:13, fontWeight:600, color:C.text }}>{t.act_attendance}</h3>
          {attSaved && <div style={{ display:"flex", alignItems:"center", gap:5, fontSize:12, color:C.success, fontWeight:500 }}><Ico.Check /> Saved</div>}
        </div>
        {CHILDREN.map((c,i) => {
          const ns = c.status === "normal" ? C.success : c.status === "moderate" ? C.warn : C.danger;
          return (
            <div key={c.id} style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"10px 0", borderBottom:i<CHILDREN.length-1?`1px solid ${C.borderSoft}`:"none" }}>
              {/* FIX: tight gap:8 avatar-to-name */}
              <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                <Avatar name={c.name} size={30} />
                <div>
                  <div style={{ fontSize:12.5, fontWeight:500, color:C.text }}>{c.name}</div>
                  <div style={{ display:"flex", gap:8, marginTop:2 }}>
                    <span style={{ fontSize:10.5, color:C.muted }}>{c.age}</span>
                    <span style={{ fontSize:10.5, color:ns, fontWeight:500 }}>{c.weight}</span>
                  </div>
                </div>
              </div>
              <div style={{ display:"flex", gap:6 }}>
                {["Present","Absent"].map(s => (
                  <button key={s} onClick={() => setAtt(a => ({ ...a, [c.id]:s }))} style={{
                    padding:"4px 12px", borderRadius:7, fontSize:11, fontWeight:500,
                    border:`1.5px solid ${att[c.id]===s ? (s==="Present"?C.success:C.danger) : C.border}`,
                    background: att[c.id]===s ? (s==="Present"?C.successBg:C.dangerBg) : "#fff",
                    color: att[c.id]===s ? (s==="Present"?C.success:C.danger) : C.muted,
                    cursor:"pointer", transition:"all 0.12s", fontFamily:"inherit",
                  }}>{s}</button>
                ))}
              </div>
            </div>
          );
        })}
        <button onClick={saveAtt}
          onMouseEnter={e => { e.currentTarget.style.boxShadow=`0 6px 18px ${C.orange}35`; e.currentTarget.style.transform="translateY(-1px)"; }}
          onMouseLeave={e => { e.currentTarget.style.boxShadow=`0 2px 8px ${C.orange}28`; e.currentTarget.style.transform=""; }}
          style={{ marginTop:14, width:"100%", padding:"12px", background:`linear-gradient(135deg,${C.orange},${C.orange2})`, color:"#fff", fontWeight:600, fontSize:13.5, border:"none", borderRadius:11, cursor:"pointer", boxShadow:`0 2px 8px ${C.orange}28`, transition:"all 0.18s ease", fontFamily:"inherit" }}>
          {t.saveAttendance}
        </button>
      </Card>
    </div>
  );
}

// ─── ROOT APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [lang, setLang]                 = useState("en");
  const [user, setUser]                 = useState(null);
  const [page, setPage]                 = useState("dashboard");
  const [collapsed, setCollapsed]       = useState(false);
  const [workers, setWorkers]           = useState(INIT_WORKERS);
  const [selectedWorker, setSelectedWorker] = useState(null);
  const [showNotif, setShowNotif]       = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showProfile, setShowProfile]   = useState(false);
  const [showLogout, setShowLogout]     = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [pageKey, setPageKey]           = useState(0);

  const t = LANG[lang];

  useEffect(() => {
    const h = () => { setShowNotif(false); setShowUserMenu(false); };
    document.addEventListener("click", h);
    return () => document.removeEventListener("click", h);
  }, []);

  const addWorker  = useCallback(w => setWorkers(p => [...p, w]), []);
  const updateUser = useCallback(form => setUser(p => ({ ...p, ...form })), []);
  const doLogout   = () => { setShowLogout(false); setUser(null); setPage("dashboard"); };
  const navigate   = id => { setPage(id); setPageKey(k=>k+1); setMobileSidebarOpen(false); };

  if (!user) return <LoginScreen onLogin={setUser} t={t} />;

  const NAV = [
    { id:"dashboard", label:t.nav_dashboard,  IC:Ico.Grid     },
    { id:"workers",   label:t.nav_workers,    IC:Ico.Users    },
    { id:"addWorker", label:t.nav_addWorker,  IC:Ico.UserPlus },
    { id:"insights",  label:t.insights_title, IC:Ico.Bar      },
    { id:"myWork",    label:t.nav_myWork,     IC:Ico.Brief    },
  ];

  const notifs = [
    { dot:C.danger, text:"3 workers inactive today",          time:"10 mins ago" },
    { dot:C.danger, text:"New alert generated for Centre A",  time:"1 hour ago"  },
    { dot:C.info,   text:"Daily plan sent successfully",      time:"2 hours ago" },
  ];

  const PageEl = {
    dashboard: <DashboardPage workers={workers} t={t} onWorkerClick={setSelectedWorker} user={user} />,
    workers:   <WorkersPage   workers={workers} t={t} onWorkerClick={setSelectedWorker} />,
    addWorker: <AddWorkerPage t={t} onAdd={addWorker} />,
    insights:  <InsightsPage  workers={workers} t={t} onWorkerClick={setSelectedWorker} />,
    myWork:    <MyWorkPage    t={t} />,
  };

  const sidebarContent = (
    <>
      <div style={{ padding:collapsed?"14px 10px 12px":"16px 16px 12px", borderBottom:`1px solid ${C.borderSoft}` }}>
        <AppLogo collapsed={collapsed} />
      </div>
      <nav style={{ flex:1, padding:"10px 8px", overflowY:"auto" }}>
        {NAV.map(item => (
          <NavItem key={item.id} IconComp={item.IC} label={item.label} active={page===item.id} onClick={() => navigate(item.id)} collapsed={collapsed} />
        ))}
      </nav>
      <div style={{ padding:"8px 8px 12px", borderTop:`1px solid ${C.borderSoft}` }}>
        {!collapsed && (
          /* FIX: tight gap:8 between avatar and name in sidebar user card */
          <div style={{ display:"flex", alignItems:"center", gap:8, padding:"8px 10px", marginBottom:6, borderRadius:10, background:C.surface, border:`1px solid ${C.borderSoft}` }}>
            <Avatar name={user.name} size={26} />
            <div style={{ minWidth:0 }}>
              <div style={{ fontSize:12, fontWeight:600, color:C.text, whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{user.name}</div>
              <div style={{ fontSize:9.5, color:C.muted, textTransform:"uppercase", letterSpacing:0.4 }}>Supervisor</div>
            </div>
          </div>
        )}
        <button onClick={() => setCollapsed(v => !v)}
          style={{ width:"100%", display:"flex", alignItems:"center", gap:8, padding:collapsed?"8px":"7px 10px", borderRadius:9, border:`1px solid ${C.border}`, background:"#fff", cursor:"pointer", color:C.sub, fontSize:11.5, fontWeight:500, justifyContent:collapsed?"center":"flex-start", transition:"all 0.15s", fontFamily:"inherit" }}
          onMouseEnter={e => e.currentTarget.style.background=C.surface}
          onMouseLeave={e => e.currentTarget.style.background="#fff"}>
          {collapsed ? <Ico.ChevR /> : <Ico.ChevL />}
          {!collapsed && "Collapse"}
        </button>
      </div>
    </>
  );

  return (
    <div style={{ display:"flex", height:"100vh", background:C.bg, fontFamily:"'Plus Jakarta Sans', system-ui, sans-serif", overflow:"hidden" }}>

      {mobileSidebarOpen && (
        <div onClick={() => setMobileSidebarOpen(false)} style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.40)", zIndex:200, backdropFilter:"blur(2px)" }} className="mobile-overlay" />
      )}

      {/* SIDEBAR */}
      <div style={{ width:collapsed?60:224, flexShrink:0, background:"#fff", borderRight:`1px solid ${C.border}`, display:"flex", flexDirection:"column", transition:"width 0.22s cubic-bezier(0.4,0,0.2,1)", overflow:"hidden", position:"relative", zIndex:10 }}
        className={`sidebar${mobileSidebarOpen?" open":""}`}>
        {sidebarContent}
      </div>

      {/* MAIN */}
      <div style={{ flex:1, display:"flex", flexDirection:"column", overflow:"hidden", minWidth:0 }}>

        {/* Topbar */}
        <div style={{ height:58, background:"#fff", borderBottom:`1px solid ${C.border}`, display:"flex", alignItems:"center", justifyContent:"space-between", padding:"0 20px 0 18px", flexShrink:0 }}>
          <div style={{ display:"flex", alignItems:"center", gap:12 }}>
            <button onClick={() => setMobileSidebarOpen(v=>!v)} className="mobile-menu-btn"
              style={{ display:"none", background:"none", border:"none", cursor:"pointer", color:C.sub, padding:4 }}>
              <Ico.Menu />
            </button>
            <div className="topbar-title">
              <div style={{ fontSize:13.5, fontWeight:700, color:C.text, letterSpacing:-0.2 }}>Anganwadi Support Dashboard</div>
              <div style={{ fontSize:11, color:C.muted, fontWeight:400, marginTop:1 }}>{NAV.find(n=>n.id===page)?.label} · {new Date().toLocaleDateString("en-IN",{weekday:"short",day:"numeric",month:"short"})}</div>
            </div>
          </div>

          <div style={{ display:"flex", alignItems:"center", gap:8 }}>
            {/* Language toggle */}
            <div style={{ display:"flex", background:C.surface, borderRadius:8, padding:2, gap:1, border:`1px solid ${C.border}` }}>
              {["en","hi"].map(l => (
                <button key={l} onClick={() => setLang(l)}
                  style={{ padding:"4px 10px", borderRadius:7, border:"none", background:lang===l?"#fff":"transparent", color:lang===l?C.orange:C.sub, fontSize:11.5, fontWeight:lang===l?600:400, cursor:"pointer", transition:"all 0.13s", boxShadow:lang===l?"0 1px 3px rgba(0,0,0,0.06)":"none", fontFamily:"inherit" }}>
                  {l==="en"?"EN":"हि"}
                </button>
              ))}
            </div>
            {/* Bell */}
            <div style={{ position:"relative" }} onClick={e => { e.stopPropagation(); setShowNotif(v=>!v); setShowUserMenu(false); }}>
              <button
                onMouseEnter={e => e.currentTarget.style.background=C.surface}
                onMouseLeave={e => e.currentTarget.style.background="#fff"}
                style={{ width:36, height:36, borderRadius:10, border:`1px solid ${C.border}`, background:"#fff", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", color:C.sub, position:"relative", transition:"all 0.15s" }}>
                <Ico.Bell />
                <div style={{ position:"absolute", top:7, right:7, width:6, height:6, borderRadius:"50%", background:C.danger, border:"1.5px solid #fff" }} />
              </button>
              {showNotif && <NotifPanel onClose={() => setShowNotif(false)} notifs={notifs} t={t} />}
            </div>
            {/* Avatar */}
            <div style={{ position:"relative" }} onClick={e => { e.stopPropagation(); setShowUserMenu(v=>!v); setShowNotif(false); }}>
              <div style={{ cursor:"pointer", borderRadius:"50%", transition:"opacity 0.15s" }}
                onMouseEnter={e => e.currentTarget.style.opacity="0.85"}
                onMouseLeave={e => e.currentTarget.style.opacity="1"}>
                <Avatar name={user.name} size={34} />
              </div>
              {showUserMenu && <UserMenu onProfile={() => { setShowProfile(true); setShowUserMenu(false); }} onLogout={() => { setShowLogout(true); setShowUserMenu(false); }} t={t} />}
            </div>
          </div>
        </div>

        {/* Page content */}
        <div style={{ flex:1, overflowY:"auto", padding:"18px 22px", backgroundImage:"radial-gradient(circle, #d1d1d8 1px, transparent 1px)", backgroundSize:"24px 24px" }} className="page-content">
          <div key={pageKey}>{PageEl[page]}</div>
        </div>
      </div>

      {selectedWorker && <WorkerPanel worker={selectedWorker} onClose={() => setSelectedWorker(null)} t={t} isSupervisor={true} />}
      {showProfile    && <ProfileModal user={user} onClose={() => setShowProfile(false)} onSave={form => { updateUser(form); }} t={t} />}
      {showLogout     && <LogoutConfirm onConfirm={doLogout} onCancel={() => setShowLogout(false)} t={t} />}

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&display=swap');
        html, body, #root { margin: 0; padding: 0; width: 100%; height: 100%; overflow: hidden; }

        @keyframes fadeUp    { from{opacity:0;transform:translateY(10px)} to{opacity:1;transform:translateY(0)} }
        @keyframes greetSlide{ from{opacity:0;transform:translateX(-24px) scale(0.98)} to{opacity:1;transform:translateX(0) scale(1)} }
        @keyframes slideIn   { from{opacity:0;transform:translateX(24px)}  to{opacity:1;transform:translateX(0)} }
        @keyframes fadeDown  { from{opacity:0;transform:translateY(-8px)}  to{opacity:1;transform:translateY(0)} }
        @keyframes fadeRight { from{opacity:0;transform:translateX(-16px)} to{opacity:1;transform:translateX(0)} }
        @keyframes fadeIn    { from{opacity:0}                             to{opacity:1} }
        @keyframes scaleIn   { from{opacity:0;transform:scale(0.94)}       to{opacity:1;transform:scale(1)} }
        @keyframes spin      { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }

        ::-webkit-scrollbar { width: 4px; height: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #E5E5E7; border-radius: 10px; }
        ::-webkit-scrollbar-thumb:hover { background: #FFE0C4; }

        * { box-sizing: border-box; }
        input, select, button, textarea { font-family: 'Plus Jakarta Sans', system-ui, sans-serif; }

        @media (max-width: 900px) {
          .sidebar { position: fixed !important; left: -240px; z-index: 250 !important; transition: left 0.22s ease, width 0.22s ease !important; width: 240px !important; }
          .sidebar.open { left: 0 !important; }
          .mobile-overlay { display: block !important; }
          .mobile-menu-btn { display: flex !important; }
          .stats-grid { grid-template-columns: repeat(2,1fr) !important; }
          .form-grid { grid-template-columns: 1fr !important; }
          .chart-grid { grid-template-columns: 1fr !important; }
          .page-content { padding: 14px 16px !important; }
          .login-brand { display: none !important; }
          .worker-panel { width: 100vw !important; }
        }

        @media (max-width: 520px) {
          .stats-grid { grid-template-columns: 1fr 1fr !important; }
          .page-content { padding: 12px !important; }
          .topbar-title { display: none !important; }
        }
      `}</style>
    </div>
  );
}

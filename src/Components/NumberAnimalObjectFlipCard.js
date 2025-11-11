import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Swal from "sweetalert2";
import logo from "./image.jpg"; // تأكد إنو عندك مسار الصورة الصحيح

export default function NumberAnimalObjectFlipCard() {
  const [flipped, setFlipped] = useState(false);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  const [name, setName] = useState("");
  const [savedName, setSavedName] = useState("");
  const [savedName2, setSavedName2] = useState("");
  const [randomContent, setRandomContent] = useState(null);
  const [visibleNumbers, setVisibleNumbers] = useState([]);
  const [visibleObjects, setVisibleObjects] = useState([]);
  const [visibleAnimals, setVisibleAnimals] = useState([])

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const list = [
    { key: "دعاء", contenu: "اللهم ارزقني سعادةً لا تنقطع، وراحةً لا تزول 🤍" },
    { key: "حكمة", contenu: "الصبر مفتاح الفرج 🌿" },
    { key: "شعر", contenu: "إذا الشعب يوماً أراد الحياة فلا بد أن يستجيب القدر 💛" },
    { key: "دعاء", contenu: "اللهم اجعل لي من كل همٍّ فرجًا ومن كل ضيقٍ مخرجًا 🌸" },
    { key: "شعر", contenu: "ومن يتهيب صعود الجبال يعش أبد الدهر بين الحفر 💫" },
    { key: "حكمة", contenu: "العقل زينة 🤍" },
    { key: "دعاء", contenu: "اللهم اغفر لي ولوالدي ولجميع المسلمين 🙏" },
    { key: "شعر", contenu: "أنا الذي نظر الأعمى إلى أدبي وأسمعت كلماتي من به صمم 💖" },
    { key: "حكمة", contenu: "من جد وجد ومن زرع حصد 🕊️" },
    { key: "دعاء", contenu: "اللهم وسّع رزقي وبارك لي فيما أعطيتني 🌾" },
    { key: "شعر", contenu: "إذا المرء لم يخطئ فلن يعرف قيمة الصواب 🌿" },
    { key: "دعاء", contenu: "اللهم نور قلبي واجعل القرآن ربيع قلبي 💫" },
    { key: "حكمة", contenu: "القناعة كنز لا يفنى 💛" },
  ];

  const cardStyles = {
    card: {
      width: windowWidth < 1000 ? "200px" : "280px",
      height: windowWidth < 1000 ? "300px" : "420px",
      transformStyle: "preserve-3d",
      margin: "20px",
      position: "relative",
    },
    face: {
      position: "absolute",
      inset: 0,
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      fontSize: windowWidth < 1000 ? "24px" : "32px",
      fontWeight: "bold",
      borderRadius: "20px",
      backfaceVisibility: "hidden",
      boxShadow: "0 10px 25px rgba(0, 0, 0, 0.25)",
    },
    back: { background: "#1e1e2f", color: "white" },
    front: { background: "white", color: "#222", transform: "rotateY(180deg)" },
  };

  const numbers = Array.from({ length: 30 }, (_, i) => i + 1);
  const objects = [
    "🏠","🔒","📚","🚗","✏️","🪑","🪟","💡","⏰","📱","🗝️","🎒",
    "🌳","🖼️","☂️","🚪","🐴","🧺","📦","🌸","🖊️","🕯️",
    "🎁","🔑","🛋️","🛏️","🚪","📖","🖌️","🎨"
  ];
  const animals = [
    '🐵','🦁','🐘','🐯','🦊','🐻',
    '🦓','🦒','🐶','🐴','🐑','🦆',
    '🐔','🐄','🦌','🐝','🐢','🐊',
    '🦜','🐟','🦈','🐼','🦢','🐳',
    '🐸','🦘','🐹','🦛','🦍','🦩'
  ];

  useEffect(() => {
    setVisibleNumbers(numbers.map(n => ({ id: n, value: n, hidden:false })));
    setVisibleObjects(objects.map((o, i) => ({ id: i, icon: o, hidden:false })));
    setVisibleAnimals(animals.map((a, i) => ({ id: i, icon: a, hidden:false })));
  }, []);

  const flipCard = () => {
    const randomIndex = Math.floor(Math.random() * list.length);
    setRandomContent(list[randomIndex]);
    setFlipped(true);
    setSavedName("");
  };

  const handleIconClick = (type, id) => {
    if(!savedName) {
      Swal.fire({
        icon: "warning",
        title: "تنبيه",
        text: "اكتب اسمك أولاً!",
      });
      return;
    }
    flipCard();
    if(type === "number") setVisibleNumbers(prev => prev.map(n => n.id === id ? {...n, hidden:true} : n));
    if(type === "object") setVisibleObjects(prev => prev.map(o => o.id === id ? {...o, hidden:true} : o));
    if(type === "animal") setVisibleAnimals(prev => prev.map(a => a.id === id ? {...a, hidden:true} : a));
  };

  const allIconsHidden =
    visibleNumbers.every(n => n.hidden) &&
    visibleObjects.every(o => o.hidden) &&
    visibleAnimals.every(a => a.hidden);

  const numbersPerRow = windowWidth < 1000 ? 6 : 15;
  const numberRows = [];
  for (let i = 0; i < visibleNumbers.length; i += numbersPerRow) {
    numberRows.push(visibleNumbers.slice(i, i + numbersPerRow));
  }

  const isSmallScreen = windowWidth < 1000;
  const leftMargin = "69px";
  const rightMargin = "69px";

  const renderIconRows = (icons, type) => {
    const rows = [];
    const perRow = 3;
    for(let i = 0; i < icons.length; i += perRow){
      rows.push(icons.slice(i, i + perRow));
    }
    return rows.map((row, idx) => (
      <div key={idx} style={{display:"flex", gap:"8px"}}>
        {row.map(icon => (
          <div key={icon.id} 
               style={{
                 width:"40px", height:"40px", display:"flex",
                 justifyContent:"center", alignItems:"center",
                 background: icon.hidden ? "#f0f0f0" : "#fff",
                 border:"2px solid #333",
                 borderRadius:"50%", cursor: icon.hidden ? "default" : "pointer",
                 fontSize:"18px", fontWeight:"bold",
                 opacity: icon.hidden ? 0 : 1,
                 transition: "opacity 0.3s"
               }}
               onClick={() => !icon.hidden && handleIconClick(type, icon.id)}
          >
            {type==="number" ? icon.value : icon.icon}
          </div>
        ))}
      </div>
    ));
  };

  const saveName = () => {
    if (!name.trim() || name.trim().length < 1) {
      Swal.fire({
        icon: "warning",
        title: "تنبيه",
        text: "الاسم يجب أن يحتوي على حرف واحد على الأقل!",
      });
      return;
    }
    setSavedName(name);
    setSavedName2(name);
    Swal.fire({
      icon: "success",
      title: "تم",
      text: "تم حفظ الاسم!",
      timer: 1500,
      showConfirmButton: false
    });
  };

  const resetAll = () => {
    setVisibleNumbers(numbers.map(n => ({ id: n, value: n, hidden:false })));
    setVisibleObjects(objects.map((o, i) => ({ id: i, icon: o, hidden:false })));
    setVisibleAnimals(animals.map((a, i) => ({ id: i, icon: a, hidden:false })));
    setFlipped(false);
    setName("");
    setSavedName("");
    setRandomContent(null);
  };

  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      minHeight: "100vh",
      justifyContent: "center",
      padding: "10px",
      marginTop: isSmallScreen ? "0px" : "-30px",
    }}>

      {/* Header */}
      <header style={{
        width:"100%",
        marginBottom:"20px",
        backgroundColor: '#333', 
        padding: '12px 16px', 
        position: 'sticky', 
        top: 0, 
        zIndex: 20, 
        borderBottom: '2px solid #222', 
        borderRadius: '0 0 12px 12px', 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        gap: '8px', 
        boxShadow: '0 -6px 20px rgba(0,0,0,0.3)'
      }}>
        <img src={logo} alt="Logo" style={{ width: '30px', height: '30px', borderRadius:'50%' }} />
        <h1 style={{
          fontSize: '18px', fontWeight: 'bold', display: 'flex', 
          alignItems: 'center', justifyContent: 'center', gap: '5px', 
          color: '#fff', margin: 0, textShadow: '0 0 4px #ccc'
        }}>
          شوق دبي 🧚🏻‍♀️❤️🫶🏼
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/c/cb/Flag_of_the_United_Arab_Emirates.svg" 
            alt="UAE" 
            style={{ width: '24px', height: '16px' }} 
          />
        </h1>
      </header>


      {/* Numbers */}
      <div style={{ display:"flex", flexDirection:"column", gap:"10px", marginBottom:"20px" }}>
        {numberRows.map((row, idx) => (
          <div key={idx} style={{ display:"flex", justifyContent:"center", gap:"10px", flexWrap:"wrap" }}>
            {row.map(num => (
              <div key={num.id} style={{
                width:"40px", height:"40px", display:"flex",
                justifyContent:"center", alignItems:"center",
                background: num.hidden ? "#f0f0f0" : "#fff",
                border:"2px solid #333",
                borderRadius:"50%", cursor: num.hidden ? "default" : "pointer",
                fontSize:"16px", fontWeight:"bold",
                opacity: num.hidden ? 0 : 1,
                transition:"opacity 0.3s"
              }} onClick={() => handleIconClick("number", num.id)}>
                {num.value}
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div style={{
        display:"flex",
        flexDirection:isSmallScreen ? "column" : "row",
        alignItems:isSmallScreen ? "center" : "flex-start",
        justifyContent:"center",
        gap:"20px",
        width:"100%"
      }}>
        {!isSmallScreen && <div style={{ display:"flex", flexDirection:"column", gap:"6px", marginRight:leftMargin }}>
          {renderIconRows(visibleObjects, "object")}
        </div>}

        {/* Flip Card */}
        <motion.div style={cardStyles.card} animate={{ rotateY: flipped ? 180 : 0 }} transition={{ duration: 0.6 }}>
          <div style={{ ...cardStyles.face, ...cardStyles.back }}>
            جرب حظك
          </div>

          <div style={{ ...cardStyles.face, ...cardStyles.front, flexDirection:"column", gap:"10px", background: "#fdf6f0", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}>
            {savedName2}
            {randomContent && (
              <div style={{
                marginTop: "10px",
                fontSize: isSmallScreen ?"18px":"28px",
                textAlign: "right",
                direction: "rtl",
                padding: "12px 16px",
                borderRadius: "12px",
                maxWidth: "90%",
                margin: "10px auto",
                color: "#333",
                fontWeight: "500"
              }}>
                {randomContent.key === "شعر" && <div>📜 بيت شعر : {randomContent.contenu}</div>}
                {randomContent.key === "حكمة" && <div>💡 حكمة اليوم : {randomContent.contenu}</div>}
                {randomContent.key === "دعاء" && <div>🙏 دعاؤك اليوم : {randomContent.contenu}</div>}
              </div>
            )}
          </div>
        </motion.div>

        {!isSmallScreen && <div style={{ display:"flex", flexDirection:"column", gap:"6px", marginLeft:rightMargin }}>
          {renderIconRows(visibleAnimals, "animal")}
        </div>}
      </div>

      {/* Input / زر تم / زر إعادة الكل */}
      <div style={{ marginTop:"25px", display:"flex", gap:"10px" }}>
        {allIconsHidden ? (
          <button
            onClick={resetAll}
            style={{
              padding:"10px 20px",
              borderRadius:"8px",
              background:"orange",
              color:"white",
              border:"none",
              cursor:"pointer",
              fontSize:"18px",
              fontWeight:"bold",
            }}
          >
            إعادة الكل
          </button>
        ) : !flipped ? (
          <>
            <input
              type="text"
              placeholder="اكتب اسمك..."
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => { if(e.key === "Enter") saveName(); }}
              style={{
                padding:"8px",
                borderRadius:"8px",
                border:"1px solid #999",
                fontSize:"16px",
                width:"160px",
              }}
            />
            <button onClick={saveName} style={{
              padding:"8px 16px",
              borderRadius:"8px",
              background:"#222",
              color:"white",
              border:"none",
              cursor:"pointer",
              fontSize:"16px",
            }}>
              تم
            </button>
          </>
        ) : (
          <button onClick={() => setFlipped(false)} style={{
            padding:"10px 20px",
            borderRadius:"8px",
            background:"green",
            color:"white",
            border:"none",
            cursor:"pointer",
            fontSize:"18px",
            fontWeight:"bold",
          }}>
            العب مرة أخرى
          </button>
        )}
      </div>

      {/* Small Screen Icons */}
      {isSmallScreen && (
        <div style={{ display:"flex", gap:"20px", marginTop:"20px" }}>
          <div style={{ display:"flex", flexDirection:"column", gap:"6px" }}>
            {renderIconRows(visibleObjects, "object")}
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:"6px" }}>
            {renderIconRows(visibleAnimals, "animal")}
          </div>
        </div>
      )}
    </div>
  );
}

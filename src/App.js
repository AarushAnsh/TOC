import React from "react";

export default function App() {
  // ✅ Book Index chapters
  const indexChapters = [
    {
      name: "Chapter 1: स्वर और उनकी मात्राओं की पहचान",
      link: "https://www.eduqrcode.com/read_qr?id=TVVrQTFBR2JDbTJCWjQzcnB0emdCZz09&base=encrypt"
    },
    {
      name: "Chapter 2: बिंदु और चंद्रबिंदु",
      link: "https://www.eduqrcode.com/read_qr?id=KzdweWY3WGdmaE5pVVMxWkpQenQ0dz09&base=encrypt"
    },
    {
      name: "Chapter 3: संयुक्त व्यंजन",
      link: "https://www.eduqrcode.com/read_qr?id=Y2NaVlh2aFYwczY4dS8zT2JudkZRZz09&base=encrypt"
    },
    {
      name: "Chapter 4: दो व्यंजन साथ-साथ",
      link: "https://www.eduqrcode.com/read_qr?id=aHVDYlZNeW5NMGxzaWJ2OVhtb3R6dz09&base=encrypt"
    },
    {
      name: "Chapter 5: कुछ अन्य ध्वनियाँ",
      link: "https://www.eduqrcode.com/read_qr?id=eUtWc0JNTU9iWnhqcjZxNXJYQ21Ndz09&base=encrypt"
    },
    {
      name: "Chapter 6: ‘र’ के विभिन्न रूप",
      link: "https://www.eduqrcode.com/read_qr?id=dFY3UkExdWJMcXY0cFowQ0tnamdSZz09&base=encrypt"
    },
    {
      name: "Chapter 7: पढ़ने का समय - भाग 01, 02, 03",
      link: "https://www.eduqrcode.com/read_qr?id=NjcvamR1QU5WUVAwVzBBQmZUUGJlZz09&base=encrypt"
    },
    {
      name: "Chapter 8: खेल-खेल में",
      link: "https://www.eduqrcode.com/read_qr?id=YXJqK2hQb3hUblBTdWUrdTB6SFJ6UT09&base=encrypt"
    }
  ];

  // ✅ Grammar chapters (add your own)
  const grammarChapters = [
    { name: "Lesson 1: हमारी भाषा", link: "https://www.eduqrcode.com/read_qr?id=MUFWS1ZzcHArYjZGdEFJaDRDdTcxZz09&base=encrypt" },
    { name: "Lesson 2: वर्णमाला", link: "https://www.eduqrcode.com/read_qr?id=M2hKR0E4TkthNzVPWnFJcEFDOGs5Zz09&base=encrypt" },
    { name: "Lesson 3: मात्राएँ", link: "https://www.eduqrcode.com/read_qr?id=WWdoQzVUQjREU1FDR3o1RzJ5TTcwQT09&base=encrypt" },
    { name: "Lesson 4: शब्द", link: "https://www.eduqrcode.com/read_qr?id=M2VDZTRRUkFzTTlqRVAxbFZobFMwdz09&base=encrypt" },
    { name: "Lesson 5: वाक्य", link: "https://www.eduqrcode.com/read_qr?id=UXprb1RGd2p0SE5BUGY1WU5KM0xadz09&base=encrypt" },
    { name: "Lesson 6: नाम बताने वाले शब्द (संज्ञा)", link: "https://www.eduqrcode.com/read_qr?id=TlIrWjViVGM3by9jOUxsQlJKRmt3dz09&base=encrypt" },

     { name: "Lesson 7: लिंग (लड़का-लड़की )", link: "https://www.eduqrcode.com/read_qr?id=TlIrWjViVGM3by9jOUxsQlJKRmt3dz09&base=encrypt" },

     { name: "Lesson 8:एक-अनेक (वचन )", link: "https://www.eduqrcode.com/read_qr?id=VGdrU1ozVzJzR2kyc0ZwRE93ci81Zz09&base=encrypt" },

     
      { name: "Lesson 9:नाम की जगह (सर्वनाम )", link: "https://www.eduqrcode.com/read_qr?id=S2RYRFlSck5lRy9Bc3h6NFd0UHQvUT09&base=encrypt" },
     
      { name: "Lesson 10 :विशेषता बताने वाले शब्द (विशेषण)", link: "https://www.eduqrcode.com/read_qr?id=emxQVkp5cnVPL3ppNnQzRlp3a05uQT09&base=encrypt"

      },
      { name: "Lesson 11 :काम बताने वाले शब्द (क्रिया)", link:"https://www.eduqrcode.com/read_qr?id=RVliSS84SVViV0NrbXZvZWsrOVRvUT09&base=encrypt"

      },
      { name: "Lesson 12 :समान अर्थ वाले शब्द (समानार्थी शब्द)", link:"https://www.eduqrcode.com/read_qr?id=T292SlhLUlVzcVJlRDU2NlpSbElFUT09&base=encrypt"

      },
      {
        name: "Lesson 13 :उलटे अर्थ वाले शब्द (विलोम शब्द)", link:"https://www.eduqrcode.com/read_qr?id=T0cvVWxBNERkQlNub3pQSGtZamxZUT09&base=encrypt"

      },
      {
         name: "Lesson 14 :चित्र-वर्णन", link:"https://www.eduqrcode.com/read_qr?id=T0cvVWxBNERkQlNub3pQSGtZamxZUT09&base=encrypt"

      },
      {
        name: "Lesson 15 : गिनती, दिन और महीने", link:"https://www.eduqrcode.com/read_qr?id=ZVVmSjRGRFAvZkhtWkdSeXR5c1d0Zz09&base=encrypt"
      }




  ];

  return (
    <div style={styles.page}>
      <h1 style={styles.mainTitle}>📘 Book Portal</h1>

      <div style={styles.columns}>
        {/* 📚 Book Index Column */}
        <div style={styles.container}>
          <h2 style={styles.title}>📚 Hindi Literature</h2>
          <ul style={styles.list}>
            {indexChapters.map((chapter, index) => (
              <li key={index} style={styles.item}>
                <a href={chapter.link} target="_blank" rel="noopener noreferrer" style={styles.link}>
                  {chapter.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* 📖 Book Grammar Column */}
        <div style={styles.container}>
          <h2 style={styles.title}>📘 Hindi Grammar</h2>
          <ul style={styles.list}>
            {grammarChapters.map((chapter, index) => (
              <li key={index} style={styles.item}>
                <a href={chapter.link} target="_blank" rel="noopener noreferrer" style={styles.link}>
                  {chapter.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

// 🎨 Styling
const styles = {
  page: {
    fontFamily: "Segoe UI, sans-serif",
    backgroundColor: "#f9fafc",
    minHeight: "100vh",
    padding: "40px"
  },
  mainTitle: {
    textAlign: "center",
    color: "#333",
    marginBottom: "40px"
  },
  columns: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "40px",
    maxWidth: "1200px",
    margin: "0 auto",
  },
  container: {
    background: "#fff",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  },
  title: {
    color: "#0078d4",
    marginBottom: "20px",
    textAlign: "center"
  },
  list: {
    listStyle: "none",
    padding: 0,
    margin: 0
  },
  item: {
    background: "#fefefe",
    padding: "12px 15px",
    margin: "10px 0",
    borderRadius: "8px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
    transition: "transform 0.2s",
  },
  link: {
    textDecoration: "none",
    color: "#333",
    fontSize: "16px",
    fontWeight: 500,
  },
  "@media (maxWidth: 768px)": {
    columns: { gridTemplateColumns: "1fr" }
  }
};

import { useState, useMemo } from "react";

export default function SecretWeaponLength() {
  const shaftMaxList = {
      "Fujikura Grand Bassara 29 L": '46 1/2"',
      "Fujikura Pro Blue 50 - R": '46 1/2"',
      "Fujikura Pro Blue 50 - R2": '46 1/2"',
      "Fujikura Pro Blue 60 - R": '46 1/2"',
      "Fujikura Pro Blue 60 - S": '46 1/2"',
      "Fujikura Pro Blue 60 - X": '46 1/2"',
      "Fujikura Pro Blue 70 - S": '46 1/2"',
      "Fujikura Pro Blue 70 - X": '46 1/2"',
      "Fujikura Sakura 40 - L": '45 1/2"',

      "Fujikura Ventus VeloCore+ Black 6 - S": '46 1/2"',
      "Fujikura Ventus VeloCore+ Black 6 - X": '46 1/2"',
      "Fujikura Ventus VeloCore+ Black 7 - S": '46 1/2"',
      "Fujikura Ventus VeloCore+ Black 7 - X": '46 1/2"',

      "Fujikura Ventus VeloCore+ Blue 5 - R": '46 1/2"',
      "Fujikura Ventus VeloCore+ Blue 5 - S": '46 1/2"',
      "Fujikura Ventus VeloCore+ Blue 6 - S": '46 1/2"',
      "Fujikura Ventus VeloCore+ Blue 6 - X": '46 1/2"',
      "Fujikura Ventus VeloCore+ Blue 7 - S": '46 1/2"',
      "Fujikura Ventus VeloCore+ Blue 7 - X": '46 1/2"',

      "Fujikura Ventus VeloCore+ Red 5 - R": '46 1/2"',
      "Fujikura Ventus VeloCore+ Red 5 - R2": '46 1/2"',
      "Fujikura Ventus VeloCore+ Red 5 - S": '46 1/2"',
      "Fujikura Ventus VeloCore+ Red 6 - S": '46 1/2"',

      "Graphite Design Tour AD DI 5 - S": '46 1/2"',
      "Graphite Design Tour AD DI 6 - S": '46 1/2"',
      "Graphite Design Tour AD DI 7 - S": '46 1/2"',

      "Graphite Design Tour AD FI 4 - A": '46 1/2"',
      "Graphite Design Tour AD FI 5 - R": '46 1/2"',
      "Graphite Design Tour AD FI 6 - S": '46 1/2"',
      "Graphite Design Tour AD FI 6 - X": '46 1/2"',
      "Graphite Design Tour AD FI 7 - S": '46 1/2"',
      "Graphite Design Tour AD FI 7 - X": '46 1/2"',

      "Graphite Design Tour AD GC 4 - A": '46 1/2"',
      "Graphite Design Tour AD GC 5 - R": '46 1/2"',
      "Graphite Design Tour AD GC 5 - S": '46 1/2"',
      "Graphite Design Tour AD GC 6 - S": '46 1/2"',

      "Graphite Design Tour AD HD 4- R2": '46 1/2"',
      "Graphite Design Tour AD HD 5- R": '46 1/2"',
      "Graphite Design Tour AD HD 5- S": '46 1/2"',

      "Graphite Design Tour AD IZ 5- R": '46 1/2"',
      "Graphite Design Tour AD IZ 5- R2": '46 1/2"',

      "Graphite Design Tour AD VF 5 - S": '46 1/2"',
      "Graphite Design Tour AD VF 5 - X": '46 1/2"',
      "Graphite Design Tour AD VF 6 - S": '46 1/2"',
      "Graphite Design Tour AD VF 6 - X": '46 1/2"',
      "Graphite Design Tour AD VF 7 - S": '46 1/2"',
      "Graphite Design Tour AD VF 7 - X": '46 1/2"',

      "Graphite Design Tour AD XC 4 - R2": '46 1/2"',
      "Graphite Design Tour AD XC 5 - R": '46 1/2"',
      "Graphite Design Tour AD XC 5 - S": '46 1/2"',
      "Graphite Design Tour AD XC 6- S": '46 1/2"',
      "Graphite Design Tour AD XC 6- X": '46 1/2"',
      "Graphite Design Tour AD XC 7-X": '46 1/2"',

      "KBS PGW 50 - R": '46 1/2"',
      "KBS PGW 60 - R": '46 1/2"',
      "KBS PGW 60 - S": '46 1/2"',
      "KBS PGW 60 - X": '46 1/2"',
      "KBS PGW 70 - S": '46 1/2"',
      "KBS PGW 70 - X": '46 1/2"',

      "MCA Diamana 2023 S+ 60g- R": '46 1/2"',
      "MCA Diamana 2023 S+ 60g- S": '46 1/2"',
      "MCA Diamana 2023 S+ 60g- X": '46 1/2"',
      "MCA Diamana 2023 S+ 70g- S": '46 1/2"',
      "MCA Diamana 2023 S+ 70g- X": '46 1/2"',

      "MCA Kai'li Blue 60 R": '46 1/2"',
      "MCA Kai'li Blue 60 S": '46 1/2"',
      "MCA Kai'li Blue 60 X": '46 1/2"',
      "MCA Kai'li Blue 70 S": '46 1/2"',
      "MCA Kai'li Blue 70 X": '46 1/2"',

      "MCA Tensei AV X-Link Blue 55 R": '46 1/2"',
      "MCA Tensei AV X-Link Blue 65 R": '46 1/2"',
      "MCA Tensei AV X-Link Blue 65 S": '46 1/2"',
      "MCA Tensei AV X-Link Blue 75 S": '46 1/2"',

      "MCA Tensei AV X-Link White 65 S": '46 1/2"',
      "MCA Tensei AV X-Link White 65 X": '46 1/2"',
      "MCA Tensei AV X-Link White 75 S": '46 1/2"',
      "MCA Tensei AV X-Link White 75 X": '46 1/2"',

      "Project X Cypher 2.0 40 4.0": '45 1/2"',
      "Project X Cypher 2.0 40 5.0": '46 1/2"',
      "Project X Cypher 2.0 40 5.5": '46 1/2"',
      "Project X Cypher 2.0 50 5.5": '46 1/2"',
      "Project X Cypher 2.0 50 6.0": '46 1/2"',

      "Project X Denali Frost Blue 50 5.0": '46 1/2"',
      "Project X Denali Frost Blue 50 5.5": '46 1/2"',
      "Project X Denali Frost Blue 50 6.0": '46 1/2"',
      "Project X Denali Frost Blue 60 5.5": '46 1/2"',
      "Project X Denali Frost Blue 60 6.0": '46 1/2"',
      "Project X Denali Frost Blue 60 6.5": '46 1/2"',
      "Project X Denali Frost Blue 70 6.5": '46 1/2"',

      "Project X Denali Frost Red 40 4.0": '46 1/2"',
      "Project X Denali Frost Red 50 5.0": '46 1/2"',
      "Project X Denali Frost Red 50 5.5": '46 1/2"',
      "Project X Denali Frost Red 50 6.0": '46 1/2"',
      "Project X Denali Frost Red 60 5.5": '46 1/2"',
      "Project X Denali Frost Red 60 6.0": '46 1/2"',

      "Project X HZRDUS GEN5 Black 60 6.0": '46 1/2"',
      "Project X HZRDUS GEN5 Black 60 6.5": '46 1/2"',
      "Project X HZRDUS GEN5 Black 70 6.0": '46 1/2"',
      "Project X HZRDUS GEN5 Black 70 6.5": '46 1/2"',
      "Project X HZRDUS GEN5 Black 80 6.5": '46 1/2"',

      "Project X TITAN Black 60 6.0": '46 1/2"',
      "Project X TITAN Black 60 6.5": '46 1/2"',
      "Project X TITAN Black 70 6.0": '46 1/2"',
      "Project X TITAN Black 70 6.5": '46 1/2"',
      "Project X TITAN Black 80 6.5": '46 1/2"',

      "UST LIN - Q Blue CB 55 - A": '46 1/2"',
      "UST LIN - Q Blue CB 55 - R": '46 1/2"',
      "UST LIN - Q Blue CB 65 - R": '46 1/2"',

      "UST LIN - Q White 65 - S": '46 1/2"',
      "UST LIN - Q White 65 - X": '46 1/2"',
      "UST LIN - Q White 75 - S": '46 1/2"',
      "UST LIN - Q White 75 - X": '46 1/2"',
  };

  const shaftMinList = {
      "Fujikura Grand Bassara 29 L": '33 3/4"',
      "Fujikura Pro Blue 50 - R": '37 1/4"',
      "Fujikura Pro Blue 50 - R2": '37"',
      "Fujikura Pro Blue 60 - R": '36 3/4"',
      "Fujikura Pro Blue 60 - S": '37 1/4"',
      "Fujikura Pro Blue 60 - X": '36 3/4"',
      "Fujikura Pro Blue 70 - S": '36 1/4"',
      "Fujikura Pro Blue 70 - X": '37"',
      "Fujikura Sakura 40 - L": '41 1/2"',

      "Fujikura Ventus VeloCore+ Black 6 - S": '36"',
      "Fujikura Ventus VeloCore+ Black 6 - X": '36"',
      "Fujikura Ventus VeloCore+ Black 7 - S": '36 1/2"',
      "Fujikura Ventus VeloCore+ Black 7 - X": '37"',

      "Fujikura Ventus VeloCore+ Blue 5 - R": '36"',
      "Fujikura Ventus VeloCore+ Blue 5 - S": '36"',
      "Fujikura Ventus VeloCore+ Blue 6 - S": '36 1/2"',
      "Fujikura Ventus VeloCore+ Blue 6 - X": '36 1/2"',
      "Fujikura Ventus VeloCore+ Blue 7 - S": '36 1/2"',
      "Fujikura Ventus VeloCore+ Blue 7 - X": '36 1/2"',

      "Fujikura Ventus VeloCore+ Red 5 - R": '34 3/4"',
      "Fujikura Ventus VeloCore+ Red 5 - R2": '34 3/4"',
      "Fujikura Ventus VeloCore+ Red 5 - S": '34 3/4"',
      "Fujikura Ventus VeloCore+ Red 6 - S": '34 3/4"',

      "Graphite Design Tour AD DI 5 - S": '32 1/2"',
      "Graphite Design Tour AD DI 6 - S": '32 1/2"',
      "Graphite Design Tour AD DI 7 - S": '32 1/2"',

      "Graphite Design Tour AD FI 4 - A": '40 1/2"',
      "Graphite Design Tour AD FI 5 - R": '41"',
      "Graphite Design Tour AD FI 6 - S": '39 1/2"',
      "Graphite Design Tour AD FI 6 - X": '39"',
      "Graphite Design Tour AD FI 7 - S": '39 1/2"',
      "Graphite Design Tour AD FI 7 - X": '38 1/2"',

      "Graphite Design Tour AD GC 4 - A": '40"',
      "Graphite Design Tour AD GC 5 - R": '39 1/2"',
      "Graphite Design Tour AD GC 5 - S": '39 1/2"',
      "Graphite Design Tour AD GC 6 - S": '38 1/2"',

      "Graphite Design Tour AD HD 4- R2": '36 3/4"',
      "Graphite Design Tour AD HD 5- R": '37 1/2"',
      "Graphite Design Tour AD HD 5- S": '37 1/2"',

      "Graphite Design Tour AD IZ 5- R": '38 1/4"',
      "Graphite Design Tour AD IZ 5- R2": '38 1/4"',

      "Graphite Design Tour AD VF 5 - S": '37 1/4"',
      "Graphite Design Tour AD VF 5 - X": '37 1/4"',
      "Graphite Design Tour AD VF 6 - S": '38"',
      "Graphite Design Tour AD VF 6 - X": '38"',
      "Graphite Design Tour AD VF 7 - S": '38"',
      "Graphite Design Tour AD VF 7 - X": '38"',

      "Graphite Design Tour AD XC 4 - R2": '37"',
      "Graphite Design Tour AD XC 5 - R": '38"',
      "Graphite Design Tour AD XC 5 - S": '38"',
      "Graphite Design Tour AD XC 6- S": '38 1/4"',
      "Graphite Design Tour AD XC 6- X": '38"',
      "Graphite Design Tour AD XC 7-X": '38"',

      "KBS PGW 50 - R": '39"',
      "KBS PGW 60 - R": '35 1/2"',
      "KBS PGW 60 - S": '36"',
      "KBS PGW 60 - X": '38 1/2"',
      "KBS PGW 70 - S": '35 1/2"',
      "KBS PGW 70 - X": '37 1/2"',

      "MCA Diamana 2023 S+ 60g- R": '33 3/4"',
      "MCA Diamana 2023 S+ 60g- S": '33 3/4"',
      "MCA Diamana 2023 S+ 60g- X": '33 3/4"',
      "MCA Diamana 2023 S+ 70g- S": '33 3/4"',
      "MCA Diamana 2023 S+ 70g- X": '33 3/4"',

      "MCA Kai'li Blue 60 R": '40 1/2"',
      "MCA Kai'li Blue 60 S": '40"',
      "MCA Kai'li Blue 60 X": '40"',
      "MCA Kai'li Blue 70 S": '40"',
      "MCA Kai'li Blue 70 X": '39 1/2"',

      "MCA Tensei AV X-Link Blue 55 R": '35 3/4"',
      "MCA Tensei AV X-Link Blue 65 R": '35 3/4"',
      "MCA Tensei AV X-Link Blue 65 S": '35 3/4"',
      "MCA Tensei AV X-Link Blue 75 S": '34 3/4"',

      "MCA Tensei AV X-Link White 65 S": '36"',
      "MCA Tensei AV X-Link White 65 X": '36"',
      "MCA Tensei AV X-Link White 75 S": '36"',
      "MCA Tensei AV X-Link White 75 X": '36"',

      "Project X Cypher 2.0 40 4.0": '34"',
      "Project X Cypher 2.0 40 5.0": '32 3/4"',
      "Project X Cypher 2.0 40 5.5": '32 3/4"',
      "Project X Cypher 2.0 50 5.5": '32 3/4"',
      "Project X Cypher 2.0 50 6.0": '32 3/4"',

      "Project X Denali Frost Blue 50 5.0": '33 1/2"',
      "Project X Denali Frost Blue 50 5.5": '34"',
      "Project X Denali Frost Blue 50 6.0": '35 1/2"',
      "Project X Denali Frost Blue 60 5.5": '35"',
      "Project X Denali Frost Blue 60 6.0": '35"',
      "Project X Denali Frost Blue 60 6.5": '35"',
      "Project X Denali Frost Blue 70 6.5": '35 1/2"',

      "Project X Denali Frost Red 40 4.0": '30"',
      "Project X Denali Frost Red 50 5.0": '30 1/2"',
      "Project X Denali Frost Red 50 5.5": '30"',
      "Project X Denali Frost Red 50 6.0": '30 1/2"',
      "Project X Denali Frost Red 60 5.5": '30"',
      "Project X Denali Frost Red 60 6.0": '30 1/2"',

      "Project X HZRDUS GEN5 Black 60 6.0": '30 1/2"',
      "Project X HZRDUS GEN5 Black 60 6.5": '31"',
      "Project X HZRDUS GEN5 Black 70 6.0": '30 1/2"',
      "Project X HZRDUS GEN5 Black 70 6.5": '32 1/2"',
      "Project X HZRDUS GEN5 Black 80 6.5": '32 1/2"',

      "Project X TITAN Black 60 6.0": '30 1/2"',
      "Project X TITAN Black 60 6.5": '31"',
      "Project X TITAN Black 70 6.0": '30 1/2"',
      "Project X TITAN Black 70 6.5": '32 1/2"',
      "Project X TITAN Black 80 6.5": '32 1/2"',

      "UST LIN - Q Blue CB 55 - A": '38"',
      "UST LIN - Q Blue CB 55 - R": '38"',
      "UST LIN - Q Blue CB 65 - R": '39"',

      "UST LIN - Q White 65 - S": '38"',
      "UST LIN - Q White 65 - X": '36 1/2"',
      "UST LIN - Q White 75 - S": '37"',
      "UST LIN - Q White 75 - X": '37"',
  };

  // --- Estado del formulario ---
  const [selectedShaft, setSelectedShaft] = useState("Fujikura Pro Blue 50 - R");

  // --- Calcular resultados ---
  const results = useMemo(() => {
    const shaftLengthMax = shaftMaxList[selectedShaft] ?? "Not available";
    const shaftLengthMin = shaftMinList[selectedShaft] ?? "Not available";

    return {
      result_shaft_Max: shaftLengthMax,
      result_shaft_Min: shaftLengthMin,
    };
  }, [selectedShaft]); 

  return (
    <div style={styles.containerWrapper}>
      <div style={styles.container}>
        <h1 style={styles.title}>Secret Weapon Length Calculator</h1>
        <p style={styles.subtitle}>All lengths assume standard tipping</p>

        <div style={styles.calculator}>
          {/* Columna izquierda - formulario */}
          <div style={styles.leftCol}>
            <label>Shaft</label>
            <select style={styles.selectcontainer} value={selectedShaft} onChange={(e) => setSelectedShaft(e.target.value)}>
              {Object.keys(shaftMaxList).map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </div>

          {/* Columna medio - resultados */}
          <div style={styles.midCol}>

          </div>

          {/* Columna derecha - resultados */}
          <div style={styles.rightCol}>
            <div style={styles.resultRow}>
              <span>Maximum Length (Raw/Uncut)</span>
              <span style={styles.resultBox}>{results.result_shaft_Max}</span>
            </div>
            <div style={styles.resultRow}>
              <span>Minimum Length</span>
              <span style={styles.resultBox}>{results.result_shaft_Min}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
      containerWrapper: {
        display: "flex",
        justifyContent: "center", // Centrado horizontal
        alignItems: "center",     // Centrado vertical (opcional)
        width: "100%",
        minHeight: "100vh",       // Ocupa toda la altura visible
        marginTop: -40,
        boxSizing: "border-box"
    },
    container: { 
      fontFamily: "sans-serif", 
      textAlign: "center",
      padding: "2.5vw", // Usa % del ancho de la ventana (viewport width)
      maxWidth: "1200px", // Límite máximo para pantallas muy grandes
      margin: "0 auto",
      fontSize: "clamp(10px, 1.1vw, 18px)", // Escala entre 14px y 18px según el ancho
    },
    title: { 
      marginTop: "30px", 
      marginBottom: "-8px",   
      fontSize: "clamp(20px, 1.5vw, 30px)", // Escala de 24px a 32px
      fontWeight: "bold", 
    },
    subtitle: { 
      fontSize: "clamp(10px, 1.15vw, 25px)", 
      color: "#555", 
     },
    calculator: {
      display: "flex",
      justifyContent: "center",
      marginTop: "2vw", // Centra el contenedor calculator
      gap: "3vw",
      width: "100%", // Asegura que ocupe todo el ancho disponible
    },
    leftCol: {
      display: "flex",
      flexDirection: "column",
      gap: "7px",
      width: "min(30vw, 350px)",
      textAlign: "left",
    },
    rightCol: { 
      display: "flex", 
      flexDirection: "column",
      gap: "19px",
      width: "min(30vw, 300px)",
      alignItems: "center", // Centra los elementos hijos horizontalmente
    },
    midCol: { 
      display: "flex", 
      flexDirection: "column",
      marginTop: "1.6vw", 
      gap: "35px",
      marginRight: "13vw",
      width: "min(30vw, 30px)",
      textAlign: "right",// Centra los elementos hijos horizontalmente
    },
    resultRow: {
      display: "flex",
      justifyContent: "space-between",
      border: "1px solid #aaaaaaff",
      background: "#e0e0e0",
      padding: "16px",
      width: "min(30vw, 450px)"
    },
    resultBox: {
      background: "#63ff1bff",
      padding: ".20vw .25vw",
      fontWeight: "bold",
      fontSize: "clamp(14px, 1.5vw, 17px)"
    },
    selectcontainer :{
      width: "min(30vw, 350px)",
      fontSize: "clamp(13px, 1.05vw, 17px)"
    }
};
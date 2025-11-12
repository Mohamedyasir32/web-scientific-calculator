import { useState } from "react";
import { evaluate } from "mathjs";
import "./App.css";
import background_imgcalci from "./background_imgcalci.png";

function App() {
  const [value, setValue] = useState("");

  return (
    <div className="container">
      <img src={background_imgcalci} alt="backgroundimgcalci" />
      <div className="calculator">
        <div className="display">
          <input type="text" value={value} readOnly />
        </div>

        <div>
          <input type="button" value="AC" onClick={() => setValue("")} />
          <input type="button" value="DEL" onClick={() => setValue(value.slice(0, -1))} />
          <input type="button" value="%" onClick={(e) => setValue(value + e.target.value)} />
          <input type="button" value="sin" onClick={() => setValue(value + "sin(")} />
          <input type="button" value="π" onClick={() => setValue(value + "*π")} />
        </div>

        <div>
          <input type="button" value="√" onClick={() => setValue(value + "sqrt(")} />
          <input type="button" value="∛" onClick={() => setValue(value + "cbrt(")} />
          <input type="button" value="∜" onClick={() => setValue(value + "nthRoot(")} />
          <input type="button" value="cos" onClick={() => setValue(value + "cos(")} />
          <input type="button" value="/" onClick={(e) => setValue(value + e.target.value)} />
        </div>

        <div>
          <input type="button" value="9" onClick={(e) => setValue(value + e.target.value)} />
          <input type="button" value="8" onClick={(e) => setValue(value + e.target.value)} />
          <input type="button" value="7" onClick={(e) => setValue(value + e.target.value)} />
          <input type="button" value="tan" onClick={() => setValue(value + "tan(")} />
          <input type="button" value="*" onClick={(e) => setValue(value + e.target.value)} />
        </div>

        <div>
          <input type="button" value="6" onClick={(e) => setValue(value + e.target.value)} />
          <input type="button" value="5" onClick={(e) => setValue(value + e.target.value)} />
          <input type="button" value="4" onClick={(e) => setValue(value + e.target.value)} />
          <input type="button" value="log" onClick={() => setValue(value + "log(")} />
          <input type="button" value="-" onClick={(e) => setValue(value + e.target.value)} />
        </div>

        <div>
          <input type="button" value="3" onClick={(e) => setValue(value + e.target.value)} />
          <input type="button" value="2" onClick={(e) => setValue(value + e.target.value)} />
          <input type="button" value="1" onClick={(e) => setValue(value + e.target.value)} />
          <input type="button" value="ln" onClick={() => setValue(value + "ln(")} />
          <input type="button" value="+" onClick={(e) => setValue(value + e.target.value)} />
        </div>

        <div>
          <input type="button" value="0" onClick={(e) => setValue(value + e.target.value)} />
          <input type="button" value="00" onClick={(e) => setValue(value + e.target.value)} />
          <input type="button" value="." onClick={(e) => setValue(value + e.target.value)} />
          <input type="button" value="!" onClick={() => setValue(value + "!")} />
          <input
            type="button"
            value="="
            onClick={() => {
              try {
                let expression = value;
                expression=expression.replace(/(\d+)!/g, "factorial($1)");
                expression=expression.replace(/log\(/g, "log10(");
                expression=expression.replace(/ln\(/g, "log(");
                expression=expression.replace(/π/g, "pi");
                expression=expression.replace(/sin\(([^)]+)\)/g, 'sin(($1)*pi/180)')
                expression=expression.replace(/cos\(([^)]+)\)/g, 'cos(($1)*pi/180)')
                expression=expression.replace(/tan\(([^)]+)\)/g, 'tan(($1)*pi/180)');

              
                let openCount = (expression.match(/\(/g) || []).length;
                let closeCount = (expression.match(/\)/g) || []).length;
                expression += ")".repeat(openCount - closeCount);

                setValue(String(evaluate(expression)));
              } catch (err) {
                setValue("Error");
              }
            }}
          />
        </div>
      </div>
    </div>
  );
}

export default App;


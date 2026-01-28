import {useState, useEffect} from 'react';
export default function CurrencyConversion(){

    const [enterCurrency, setEnterCurrency] = useState("");
    const [conversionFrom, setConversionFrom] = useState("USD");
    const [conversionTo, setConversionTo] = useState("SYP");
    const [rate, setRate] = useState({});


    useEffect(() =>{
        fetch('https://v6.exchangerate-api.com/v6/b51d0ac3bd8aa99f4f4c0568/latest/USD')
        .then((res) => res.json())
        .then((data) => {
        setRate(data.conversion_rates);
        });
    },[]);

        let result = "";
        result =(
            (enterCurrency * rate[conversionFrom]) * rate[conversionTo ]
        ).toFixed();

    



    return(
        <div style={{padding:"20px", display:"flex", alignItems:"center", justifyContent:"center"}}>
    <div style={{background:"#ccc",  width:"600px", height: "600px", borderRadius:"15px"}} >

            <h1>Currency Conversion</h1>

            <input type="number" value={enterCurrency} onChange={(e) =>{
                setEnterCurrency(e.target.value);
            }}/>

            <p>Conversion from</p>
            <select value={conversionFrom} onChange={(e) =>{
                setConversionFrom(e.target.value);
            }}>
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
                <option value="JOD">JOD</option>
                <option value="SYP">SYP</option>
            </select>

            <p>to</p>

            <select value={conversionTo} onChange={(e) =>{
                setConversionTo(e.target.value);
            }}>
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
                <option value="JOD">JOD</option>
                <option value="SYP">SYP</option>
            </select>

            <h2>The Result: {result}</h2>
        </div>
        </div>
    );
}
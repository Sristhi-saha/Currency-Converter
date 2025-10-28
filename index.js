let apiKey = "417f7ba91e836054eb4dbdad";
let apiUrl = `https://v6.exchangerate-api.com/v6/${apiKey}/latest/USD`;
const fromDropdown = document.getElementById("from-currency-select");
const toDropdown = document.getElementById("to-currency-select");
let api=`https://openexchangerates.org/api/latest.json?app_id=${apiKey}`;
let currency=[
  "AED", // United Arab Emirates Dirham
  "AFN", // Afghan Afghani
  "ALL", // Albanian Lek
  "AMD", // Armenian Dram
  "ANG", // Netherlands Antillean Guilder
  "AOA", // Angolan Kwanza
  "ARS", // Argentine Peso
  "AUD", // Australian Dollar
  "AWG", // Aruban Florin
  "AZN", // Azerbaijani Manat
  "BAM", // Bosnia-Herzegovina Convertible Mark
  "BBD", // Barbadian Dollar
  "BDT", // Bangladeshi Taka
  "BGN", // Bulgarian Lev
  "BHD", // Bahraini Dinar
  "BIF", // Burundian Franc
  "BMD", // Bermudian Dollar
  "BND", // Brunei Dollar
  "BOB", // Bolivian Boliviano
  "BRL", // Brazilian Real
  "BSD", // Bahamian Dollar
  "BTN", // Bhutanese Ngultrum
  "BWP", // Botswanan Pula
  "BYN", // Belarusian Ruble
  "BZD", // Belize Dollar
  "CAD", // Canadian Dollar
  "CDF", // Congolese Franc
  "CHF", // Swiss Franc
  "CLP", // Chilean Peso
  "CNY", // Chinese Yuan
  "COP", // Colombian Peso
  "CRC", // Costa Rican Colón
  "CUP", // Cuban Peso
  "CVE", // Cape Verdean Escudo
  "CZK", // Czech Koruna
  "DJF", // Djiboutian Franc
  "DKK", // Danish Krone
  "DOP", // Dominican Peso
  "DZD", // Algerian Dinar
  "EGP", // Egyptian Pound
  "ERN", // Eritrean Nakfa
  "ETB", // Ethiopian Birr
  "EUR", // Euro
  "FJD", // Fijian Dollar
  "FKP", // Falkland Islands Pound
  "FOK", // Faroese Króna
  "GBP", // British Pound Sterling
  "GEL", // Georgian Lari
  "GGP", // Guernsey Pound
  "GHS", // Ghanaian Cedi
  "GIP", // Gibraltar Pound
  "GMD", // Gambian Dalasi
  "GNF", // Guinean Franc
  "GTQ", // Guatemalan Quetzal
  "GYD", // Guyanaese Dollar
  "HKD", // Hong Kong Dollar
  "HNL", // Honduran Lempira
  "HRK", // Croatian Kuna (now replaced by EUR)
  "HTG", // Haitian Gourde
  "HUF", // Hungarian Forint
  "IDR", // Indonesian Rupiah
  "ILS", // Israeli New Shekel
  "IMP", // Isle of Man Pound
  "INR", // Indian Rupee
  "IQD", // Iraqi Dinar
  "IRR", // Iranian Rial
  "ISK", // Icelandic Króna
  "JEP", // Jersey Pound
  "JMD", // Jamaican Dollar
  "JOD", // Jordanian Dinar
  "JPY", // Japanese Yen
  "KES", // Kenyan Shilling
  "KGS", // Kyrgystani Som
  "KHR", // Cambodian Riel
  "KID", // Kiribati Dollar
  "KMF", // Comorian Franc
  "KRW", // South Korean Won
  "KWD", // Kuwaiti Dinar
  "KYD", // Cayman Islands Dollar
  "KZT", // Kazakhstani Tenge
  "LAK", // Laotian Kip
  "LBP", // Lebanese Pound
  "LKR", // Sri Lankan Rupee
  "LRD", // Liberian Dollar
  "LSL", // Lesotho Loti
  "LYD", // Libyan Dinar
  "MAD", // Moroccan Dirham
  "MDL", // Moldovan Leu
  "MGA", // Malagasy Ariary
  "MKD", // Macedonian Denar
  "MMK", // Myanma Kyat
  "MNT", // Mongolian Tugrik
  "MOP", // Macanese Pataca
  "MRU", // Mauritanian Ouguiya
  "MUR", // Mauritian Rupee
  "MVR", // Maldivian Rufiyaa
  "MWK", // Malawian Kwacha
  "MXN", // Mexican Peso
  "MYR", // Malaysian Ringgit
  "MZN", // Mozambican Metical
  "NAD", // Namibian Dollar
  "NGN", // Nigerian Naira
  "NIO", // Nicaraguan Córdoba
  "NOK", // Norwegian Krone
  "NPR", // Nepalese Rupee
  "NZD", // New Zealand Dollar
  "OMR", // Omani Rial
  "PAB", // Panamanian Balboa
  "PEN", // Peruvian Sol
  "PGK", // Papua New Guinean Kina
  "PHP", // Philippine Peso
  "PKR", // Pakistani Rupee
  "PLN", // Polish Zloty
  "PYG", // Paraguayan Guarani
  "QAR", // Qatari Rial
  "RON", // Romanian Leu
  "RSD", // Serbian Dinar
  "RUB", // Russian Ruble
  "RWF", // Rwandan Franc
  "SAR", // Saudi Riyal
  "SBD", // Solomon Islands Dollar
  "SCR", // Seychellois Rupee
  "SDG", // Sudanese Pound
  "SEK", // Swedish Krona
  "SGD", // Singapore Dollar
  "SHP", // Saint Helena Pound
  "SLE", // Sierra Leonean Leone
  "SOS", // Somali Shilling
  "SRD", // Surinamese Dollar
  "SSP", // South Sudanese Pound
  "STN", // São Tomé and Príncipe Dobra
  "SYP", // Syrian Pound
  "SZL", // Swazi Lilangeni
  "THB", // Thai Baht
  "TJS", // Tajikistani Somoni
  "TMT", // Turkmenistani Manat
  "TND", // Tunisian Dinar
  "TOP", // Tongan Paʻanga
  "TRY", // Turkish Lira
  "TTD", // Trinidad and Tobago Dollar
  "TVD", // Tuvaluan Dollar
  "TWD", // New Taiwan Dollar
  "TZS", // Tanzanian Shilling
  "UAH", // Ukrainian Hryvnia
  "UGX", // Ugandan Shilling
  "USD", // United States Dollar
  "UYU", // Uruguayan Peso
  "UZS", // Uzbekistani Som
  "VES", // Venezuelan Bolívar
  "VND", // Vietnamese Dong
  "VUV", // Vanuatu Vatu
  "WST", // Samoan Tala
  "XAF", // Central African CFA Franc
  "XCD", // East Caribbean Dollar
  "XOF", // West African CFA Franc
  "XPF", // CFP Franc
  "YER", // Yemeni Rial
  "ZAR", // South African Rand
  "ZMW", // Zambian Kwacha
  "ZWL",  // Zimbabwean Dollar
];

//create dropdown from the currencies array
currency.forEach((curr)=>{
    const option = document.createElement("option");
    option.value = curr;
    option.text = curr;
    fromDropdown.add(option);
});

//repeat the same task for tocurrency
currency.forEach((curr)=>{
    const option = document.createElement("option");
    option.value = curr;
    option.text = curr;
    toDropdown.add(option);
})

let convertCurrency = () => {
    const amount = document.querySelector("#amount").value;
    const fromCurrency = fromDropdown.value;
    const tocurrency = toDropdown.value;

    //if amount input field is not empty
    if(amount.length != 0){
        alert("okey!!");
        fetch(apiUrl)
        .then((resp)=>resp.json())
        .then((data)=>{
            console.log(data);
            let fromRate = data.conversion_rates[fromCurrency];
            console.log(fromRate);
            let toRate = data.conversion_rates[tocurrency];
            console.log(toRate);
            let result = (amount * toRate) / fromRate;
            document.querySelector("#result").innerHTML = `${amount} ${fromCurrency} = ${result.toFixed(2)} ${tocurrency}`;
        });
    }else{
        alert("please enter a amount..");
    }
};

document.querySelector("#convert-button").addEventListener("click",convertCurrency);
window.addEventListener("load",convertCurrency);
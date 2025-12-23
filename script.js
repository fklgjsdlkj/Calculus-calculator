async function calculateIntegral() {
    try {
        const input = document.getElementById("integrationn").value.trim();
        if (!input) return;

        const encoded = encodeURIComponent(input);

        const response = await fetch(`https://newton.now.sh/api/v2/integrate/${encoded}`);

        if (!response.ok) throw new Error("Failed to fetch integral");

        const data = await response.json();
        document.getElementById("integrationans").value = "Result: " + data.result;
    } catch (error) {
        document.getElementById("integrationans").value =
            "Error: Unable to calculate integral";
        console.error(error);
    }
}

function calculateDerivative() {
    try {
        const input = document.getElementById("deffferetiation").value.trim();
        if (!input) return;

        const expr = math.parse(input);
        const derivativeResult = math.derivative(expr, 'x').toString();

        document.getElementById("deffferetiationans").value = "Result: " + derivativeResult;
    } catch (error) {
        document.getElementById("deffferetiationans").value =
            "Error: Unable to calculate derivative";
        console.error(error);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    document.querySelector("#integral button")
        .addEventListener("click", calculateIntegral);

    document.getElementById("divvv")
        .addEventListener("click", calculateDerivative);
});


const display = document.getElementById("display")

function appendToDisplay(input){
    display.value += input;

}
function clearDisplay(){
    display.value = "";

}
function calculate(){
    try{
        display.value = eval(display.value);

    }
    catch(error){
        display.value = "Error";
    }
}

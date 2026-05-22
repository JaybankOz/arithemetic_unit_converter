/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/ 
const metersToFeet = 3.281
const feetToMeter = 0.3048
const litreToGallon =0.2642
const gallonToLitre = 3.785
const kiloToPound = 2.205
const poundToKilo = 0.456
const inputEl = document.getElementById("input-el")
const convertBtn = document.getElementById("convert-btn")
const lenghthConversion = document.getElementById("length-conversion")
const volumeConversion = document.getElementById("volume-conversion")
const massConversion = document.getElementById("mass-conversion")



convertBtn.addEventListener("click", function() {
    
    const value = Number(inputEl.value)
    lenghthConversion.innerHTML = `
    ${value} meter = ${(metersToFeet * value).toFixed(3)} feet | ${value} feet = ${(feetToMeter * value).toFixed(3)} meters
    `
    volumeConversion.innerHTML = `
    ${value} litre = ${(litreToGallon * value).toFixed(3)} gallon | ${value} gallon = ${(gallonToLitre * value).toFixed(3)} litres
    `
    
    massConversion.innerHTML = `
    ${value} kilo = ${(kiloToPound * value).toFixed(3)} pounds | ${value} pounds = ${(poundToKilo * value).toFixed(3)} kilos
    `
})

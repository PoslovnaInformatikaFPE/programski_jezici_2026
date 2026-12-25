// console.log("Pokrećem konzolu")
// // var, let i const
// var a = 5
// var ime = "Petar"
// var polozio = false // boolean ili logički tip
// var cijena = null
// var proizvod = undefined
// const PDV = 0.17
// var broj 
// broj = 10
// const broj2 = 14
// const niz = [2,6,11,0,5,"Marija",false, null]
// var imePrezime = "Marija Marić"

// var b = 6
// var c = a + b
// console.log("Rezultat sabiranja je :", c)

// console.log(5+8)
// console.log("5"+"8")
// console.log(5-8)
// console.log("5"-"8")
// console.log("5"-"8a")
// kod sabiranja može da se sabira broj i string, kod ostalih operacija ne

// FUNKCIJE četvrti čas

// Definisanje funkcije (bez povratne vrijednosti)
// function sabiranje(a, b){
//     console.log("rezutat sabiranja:", a+b)
// }

// // Pozivanje funkcije
// sabiranje(4,9)
// sabiranje(10,10)

// // Nova funkcija sa povratnom vrijednoscu - ima rijec "return"
// function izracunajPopust(cijena, procenatPopusta){
//     return cijena - (cijena * procenatPopusta/100)
// }

// izracunajPopust(200,20)
// izracunajPopust(1200,15)

// let patike = 300
// let torba = 100
// let majica = 50

// let ukupno = izracunajPopust(patike, 50) + torba + majica
// console.log("ukupna cijena: ", ukupno)

// function ispis(){
//     console.log("Ja sam funkcija koja nešto ispisuje u konzoli")
// }

// ispis()

// function izracunajCijenuSaPDV(cijenaBezPDV, PDV){
//     return cijenaBezPDV + (cijenaBezPDV * PDV / 100)
// }

// console.log(izracunajCijenuSaPDV(100, 17))

// let ar1 = 100
// let ar2 = 200
// let ar3 = 300

// let ar1PDV = izracunajCijenuSaPDV(ar1, 17)
// let ar2PDV = izracunajCijenuSaPDV(ar2, 17)
// let ar3PDV = izracunajCijenuSaPDV(ar3, 17)

// console.log("ukupno:", ar1PDV + ar2PDV + ar3PDV)

// Sabiranje dva broja u input poljima

// Selektovanje elemenata, varijable ispod su HTML elementi
// const inputPoljeA = document.getElementById("brojA")
// const inputPoljeB = document.getElementById("brojB")
// const saberiDugme = document.getElementById("dugmeSabiranje")
// const poljeZaRezultat = document.getElementById("rezultatText")

// function saberiBrojeve() {
//     if (inputPoljeA.value === "" || inputPoljeB.value === "") {
//         poljeZaRezultat.textContent = "Nisu popunjena sva polja"
//     } else {
//         const rezultat = Number(inputPoljeA.value) + Number(inputPoljeB.value)
//         poljeZaRezultat.textContent = `Rezultat sabiranja je ${rezultat}`
//     }
// }

// saberiDugme.addEventListener("click", saberiBrojeve)

// NIZOVI
// const nizA = [4,8,10,3,7,0]
// console.log("Duzina niza je:", nizA.length)
// console.log("Printam broj ", nizA[2])

// console.log("Trenutni niz: ", nizA)
// nizA.pop()
// console.log("Niz posle pop", nizA)
// nizA.push(9)
// console.log("Niz posle push", nizA)
// nizA.shift()
// console.log("Niz posle shifta", nizA)
// nizA.unshift(11)
// console.log("Niz posle unshifta", nizA)

// const nizB = [1,2,3,4,5]
// console.log("nizB ", nizB)
// console.log("Find ", nizB.find(x => x>6))

// // forEach i map

// nizB.forEach(x=>console.log("Trenutni broj: ", x+2))
// console.log("nizB posle forEach", nizB)

// const nizB2 = nizB.map(x=>x+5)
// nizB.forEach(x=>console.log("Trenutni broj: ", x+2))
// console.log("nizB posle map", nizB)
// console.log("nizB2", nizB2)

// const cijeneBezPDV = [100,200,300]
// console.log("Cijene bez PDV: ", cijeneBezPDV)
// const cijeneSaPDV = cijeneBezPDV.map(x=>x*1.17)
// console.log("cijene sa PDV", cijeneSaPDV)

// Objekat
// const udzbenik = {
//     naziv: "Poslovna informatika",
//     autor: "Srđan Damjanović",
//     godina_izdanja: 2021,
//     zanr: "Informatika",
//     nastavna_literatura: true,
//     kolicina: 10
// }

// console.log("udzbenik ", udzbenik)
// console.log("godina izdanja knjige", udzbenik.godina_izdanja)

// udzbenik.godina_izdanja = 2025
// console.log("udzbenik posle izmjene godine", udzbenik)
// console.log("godina izdanja knjige", udzbenik.godina_izdanja)

// udzbenik.cijena = 35
// console.log("udzbenik posle dodate cijene", udzbenik)

// console.log("svi atributi", Object.keys(udzbenik))
// console.log("sve vrijednosti", Object.values(udzbenik))
// console.log("provjera da li ima property", Object.hasOwn(udzbenik, "autor"))

// const nizStudenata = [
//     {
//         ime:"Petar",
//         godiste: 2000
//     },
//     {
//         ime: "Milica",
//         godiste:2004
//     },
//     {
//         ime: "Ivana",
//         godiste: 2005
//     }
// ]

// console.log("prvi student", nizStudenata[0])
// console.log("ime drugog studenta", nizStudenata[1].ime)
// console.log("ime drugog studenta", nizStudenata[nizStudenata.length-1].godiste)

// nizStudenata.forEach(student=>console.log(student.ime))

// sinhrono
// console.log(1)

// setTimeout(()=>{
//     console.log(2)
// }, 2000)

// console.log(3)

// setInterval(()=>{
//     console.log("prvi print")
// },1)

// console.log("drugi print")
// console.log("treći print")

async function getUsers() {

    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users")

        if (!response.ok) { //ako fetch nije dobar
            throw new Error("Nismo dobili podatke")
        }

        const users = await response.json()
        const tableBody = document.getElementById("usersTableBody")
        tableBody.innerHTML = "" // da table body bude prazan, čišćenje

        users.forEach(user => {
            tableBody.innerHTML += `
                <tr>
                    <td>${user.id}</td>
                    <td>${user.name}</td>
                    <td>${user.email}</td>
                    <td>${user.phone}</td>
                    <td>${user.address.city}, ${user.address.street}</td>
                    <td>
                        <button onClick="deleteUser(${user.id})">Delete</button>
                    </td>
                </tr>
            `
        });

        console.log("users", users)
    } catch (err) {
        console.log("Desila se greška na fetchu - ", err.message)
    }
}

getUsers()

async function saveUser() {
    const user = {
        name: document.getElementById("name").value,
        email: document.getElementById("mail").value,
        phone: document.getElementById("phone").value,
        address: document.getElementById("address").value
    } // skupljamo podatke iz input polja koje šaljemo serveru

    if (!user.name) {
        alert("Niste upisali ime")
        return // prekida dalje izvršavanje funkcije
    }

    console.log("user: ", user)

    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users", {
            method: "POST", // metoda POST je zaslanje podataka
            headers: {
                "Contet-Type": "application/json" // oznaka za server da zna kakve podatke prima
            },
            body: JSON.stringify(user) // podaci koje šaljemo
        })

        if (!response.ok) {
            throw new Error("Nisu sačuvani podaci")
        }

        getUsers() // osvježavamo tabelu sa novim podacima, tj novim korisnikom
        alert("Uspješno je sačuvano")
    } catch (err) {
        console.log("Desila se greška prilikom čuvanja podataka - ", err.message)
    }

}

async function deleteUser(id) {
    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
            method: "DELETE"
        })

        if (!response.ok) {
            throw new Error("Nismo obrisali korisnika")
        }

        alert(`Izbrisan korisnika sa idjem ${id}`)
        getUsers()
    } catch (err) {
        console.log(err.message)
    }
}
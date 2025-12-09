// let tab = ["Nom", "Prenom", "Adresse", "Profession"]
// let response = [];

// for (let i = 0; i < tab.length; i++) {
//     const question = tab[i];
//     qst = prompt("Entrer votre : " + question);
//     response.push(qst)
// }

// alert(response)

// alert("Bienvenue dans l'application de verification des symptomes du coronavirus")

// let pourcentage = 0;

// let fievre = prompt("As-tu de le fievre ?? (oui / non)");
// if (fievre === "oui") pourcentage += 20;

// let vomit = prompt("As-tu vomis ?? (oui / non)");
// if (vomit === "oui") pourcentage += 20;

// let diarrhee = prompt("As-tu de le diarrhee ?? (oui / non)");
// if (diarrhee === "oui") pourcentage += 20;

// let mauxTete = prompt("As-tu du mauxTete ?? (oui / non)");
// if (mauxTete === "oui") pourcentage += 20;

// let toux = prompt("As-tu des toux ?? (oui / non)");
// if (toux === "oui") pourcentage += 20;


// alert("Votre pourcentage de reussite et de : " + pourcentage + "%")
// console.log("Votre pourcentage de reussite et de : " + pourcentage + "%");


// alert("Bienvenue sur notre application de verication des symptomes de coronavirus")
// const tab = ["fievre", "vomit", "diarrhee", "mauxTete", "toux"]
// let score = 0;

// for (let i = 0; i < tab.length; i++) {
//     const question = tab[i];
//     let choix = prompt("Avez vous des : " + question + "(oui / non)")
//     while (choix !== "oui" && choix !== "non") {
//         choix = prompt("Vous devez repondre par 'oui' ou 'non'")
//     }

//     if (choix === "oui") score += 20;
// }

// alert("Votre score pour la reussite du test est de : " + score + "%")

alert("Bienvenue sur notre application de vérification des symptômes de coronavirus");

const symptomes = ["fièvre", "vomissements", "diarrhée", "maux de tête", "toux"];
let score = 0;

function demanderReponse(question) {
    let reponse = prompt("Avez-vous : " + question + " ? (oui / non)");

    reponse = reponse.toLowerCase().trim();

    while (reponse !== "oui" && reponse !== "non") {
        reponse = prompt("Répondez uniquement par 'oui' ou 'non'").toLowerCase().trim();
    }

    return reponse;
}

// Boucle principale
for (let i = 0; i < symptomes.length; i++) {
    const reponse = demanderReponse(symptomes[i]);

    if (reponse === "oui") {
        score += 20;
    }
}

alert("Votre score final est : " + score + "%");


// let pourcentage = 0; 


// let fievre = prompt("Avez vous de la fievre (oui / non")
// if(fievre === "oui") pourcentage += 20

// let vomit = prompt("Avez vous vomit (oui / non")
// if(vomit === "oui") pourcentage += 20

// let diarrhee = prompt("Avez vous de la diarrhee (oui / non")
// if(diarrhee === "oui") pourcentage += 20

// let mauxTete = prompt("Avez vous de la maux de tete (oui / non")
// if(mauxTete === "oui") pourcentage += 20

// let toux = prompt("Avez vous de la toux (oui / non")
// if(toux === "oui") pourcentage += 20

// alert("Votre de score est de " + pourcentage + "%")




// const listeMots = ["Cachalot", "Petunia", "Serviette"]
// const listePhrases = ["Pas de panique", "La vie, l'univers et le reste", "Merci pour le poisson"]

// function afficherResultat(score, nbrProposes) {
//     alert("Votre score est de : " + score + " sur " + nbrProposes)
// }

// function choisirPhrasesOuMots() {
//     let choix = prompt("Veuillez choisir entre mots et phrases")
// while (choix !== "mots" && choix !== "phrases") {
//    choix = prompt("Vous devez choisir entre mots et phrases")
// }
// return choix
// }

// function lancerBoucleDeJeu(listepropositions) {
//     let score = 0;
//     for (let i = 0; i < listepropositions.length; i++) {
//         const proposition = listepropositions[i];
//         let response = prompt("Veuillez taper : " + proposition)
//         if(response === proposition) score++
//     }
//     return score
// }

// function  lancerJeu(){
//     let choix = choisirPhrasesOuMots()
//     let score = 0;
//     let nbrProposes = 0;

//     if (choix === "mots") {
//         score = lancerBoucleDeJeu(listeMots)
//         nbrProposes = listeMots.length
//     }else{
//         score = lancerBoucleDeJeu(listePhrases)
//         nbrProposes = listePhrases.length
//     }

//     afficherResultat(score, nbrProposes)
// }

// lancerJeu()





     




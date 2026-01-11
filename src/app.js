let pronoun = ['the', 'our'];
let adj = ['great', 'big'];
let noun = ['jogger', 'racoon'];


function generator() {

    for (let pronoun1 of pronoun) {
        for (let adj1 of adj) {
            for (let noun1 of noun) {
                console.log(pronoun1 + adj1 + noun1 + ".com")
            }
        }
    }


}

generator();







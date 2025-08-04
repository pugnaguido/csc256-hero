 //this function will take the input form the form and display it on the page
            function processForm(){
                // create the cariables that are short cuts to the form inputs 
                let heroName = document.getElementById("txtName");
                let heroSkills = document.getElementById("txtSkills");
                let heroWeapons = document.getElementById("txtWeapon");
                let heroHealth = document.getElementById("numHealth");
                //create output funciton
                let output = "Hero Name: " + heroName.value + "<BR>" +
                         "Skills: " + heroSkills.value + "<BR>" +
                        "Hero Weapons:" + heroWeapons.value + "<BR>" +
                        "Hero Health: " + heroHealth.value;

                            document.getElementById("divOutput").innerHTML = output;

            };
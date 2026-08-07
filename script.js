const boton = document.getElementById("searchButton");
const medicamentoInput = document.getElementById("medicineInput");
const dosis = document.getElementById("doseInput");
const resultados = document.getElementById("resultados");

const urlBase = "https://cima.aemps.es/cima/rest/medicamentos?nombre=";


// BUSCAR MEDICAMENTOS

boton.addEventListener("click", function(){

    const nombre = medicamentoInput.value;


    fetch(urlBase + nombre)

    .then(function(respuesta){
        return respuesta.json();
    })


    .then(function(datos){

        resultados.innerHTML = "";


        datos.resultados.forEach(function(med){


            if(
                dosis.value === "" ||
                med.nombre.toLowerCase().includes(dosis.value.toLowerCase())
            ){


                resultados.innerHTML += `

                    <div class="resultado" data-id="${med.nregistro}">

                        💊 ${med.nombre}

                    </div>

                `;

            }


        });


    });


});




// CLICK EN MEDICAMENTO

resultados.addEventListener("click", function(evento){


    const tarjeta = evento.target.closest(".resultado");


    if(!tarjeta){
        return;
    }


    const id = tarjeta.dataset.id;



    fetch(
        "https://cima.aemps.es/cima/rest/medicamentos?nregistro=" + id
    )


    .then(function(respuesta){
        return respuesta.json();
    })


    .then(function(datos){


        const med = datos.resultados[0];


        let fichaTecnica = "";
        let prospecto = "";


        med.docs.forEach(function(doc){


            if(doc.tipo === 1){

                fichaTecnica = doc.urlHtml;

            }


            if(doc.tipo === 2){

                prospecto = doc.urlHtml;

            }


        });



        resultados.innerHTML = `


            <div class="resultado">


                <h2>
                💊 ${med.nombre}
                </h2>


                <p>
                🏢 Laboratorio:
                ${med.labtitular}
                </p>


                <p>
                📋 ${med.cpresc}
                </p>


                <p>
                💊 Forma farmacéutica:
                ${med.formaFarmaceutica.nombre}
                </p>


                <p>
                🧪 Principio activo:
                ${med.vtm.nombre}
                </p>



                <br>


                <a href="${fichaTecnica}" target="_blank">
                    📄 Ver ficha técnica
                </a>


                <br><br>


                <a href="${prospecto}" target="_blank">
                    📄 Ver prospecto
                </a>


            </div>


        `;


    });


});
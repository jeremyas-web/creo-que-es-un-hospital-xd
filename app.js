const cliente =
supabase.createClient(
"https://zfvucvlshuvtpcjbmznp.supabase.co",
"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpmdnVjdmxzaHV2dHBjamJtem5wIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE2Mzg3ODcsImV4cCI6MjA5NzIxNDc4N30.w1cf4UG3RTHT5BLloLnIg1pWw-zz0mFa9kSfOdL5NS4"
);

async function cargarGrados(){

const {data}=await cliente
.from("grados_academicos")
.select("*")
.eq("activo",true);

grado.innerHTML =
'<option value="">Seleccione</option>';

data.forEach(g=>{

grado.innerHTML+=
`<option value="${g.id}">
${g.nombre}
</option>`;

});

}

async function cargarEnfermedades(){

const respuesta=
await cliente
.from("enfermedades_preexistentes")
.select("*");

console.log(respuesta);

enfermedad.innerHTML=
'<option value="">Seleccione</option>';

if(
!respuesta.data
||
respuesta.data.length===0
){

enfermedad.innerHTML=
'<option>No hay registros</option>';

return;

}

respuesta.data.forEach(e=>{

enfermedad.innerHTML+=
`
<option value="${e.id}">
${e.nombre}
</option>
`;

});

}

/* ========================= */
/* 🔴 INSERT CORREGIDO */
/* ========================= */

document.getElementById("formulario").addEventListener("submit", async (e) => {
e.preventDefault();

const { data, error } = await cliente
.from("pacientes")
.insert([{
nombres: document.getElementById("nombres").value,
apellidos: document.getElementById("apellidos").value,
dni: document.getElementById("dni").value,
fecha_nacimiento: document.getElementById("fecha").value,
edad: document.getElementById("edad").value,
sexo: document.getElementById("sexo").value,
celular: document.getElementById("celular").value,
correo: document.getElementById("correo").value,
direccion: document.getElementById("direccion").value,
distrito: document.getElementById("distrito").value,
estado_civil: document.getElementById("estado").value,

grado_academico_id: document.getElementById("grado").value,
enfermedad_preexistente_id: document.getElementById("enfermedad").value,

cuenta_seguro: document.getElementById("seguro").checked,
tipo_seguro: document.getElementById("tipoSeguro").value,
observaciones: document.getElementById("obs").value
}]);

if (error) {
console.log("❌ ERROR:", error);
document.getElementById("mensaje").innerText = error.message;
} else {
console.log("✅ GUARDADO:", data);
document.getElementById("mensaje").innerText = "Paciente registrado correctamente";
document.getElementById("formulario").reset();
}

});

cargarGrados();
cargarEnfermedades();

fecha.addEventListener("change", () => {

const hoy = new Date();
const nac = new Date(fecha.value);

edad.value = hoy.getFullYear() - nac.getFullYear();

});




const form = document.getElementById("dataForm");

form.addEventListener("submit", function(e){

    e.preventDefault();

    let data = JSON.parse(localStorage.getItem("mahasiswa")) || [];

    const mahasiswa = {

        nama: document.getElementById("nama").value,
        nim: document.getElementById("nim").value,
        layanan: document.getElementById("layanan").value,
        keterangan: document.getElementById("keterangan").value

    };

    data.push(mahasiswa);

    localStorage.setItem("mahasiswa", JSON.stringify(data));

    alert("Data berhasil disimpan!");

    form.reset();

});

const form = document.getElementById("dataForm");

form.addEventListener("submit", function(e){

    e.preventDefault();

    let data = JSON.parse(localStorage.getItem("mahasiswa")) || [];

    const mahasiswa = {

        nama: document.getElementById("nama").value,
        nim: document.getElementById("nim").value,
        layanan: document.getElementById("layanan").value,
        keterangan: document.getElementById("keterangan").value

    };

    data.push(mahasiswa);

    localStorage.setItem("mahasiswa", JSON.stringify(data));

    alert("Data berhasil disimpan!");

    form.reset();

});

const tbody = document.getElementById("tbody");

let data = JSON.parse(localStorage.getItem("mahasiswa")) || [];

data.forEach((item,index)=>{

tbody.innerHTML += `
<tr>
<td>${index+1}</td>
<td>${item.nama}</td>
<td>${item.nim}</td>
<td>${item.layanan}</td>
<td>${item.keterangan}</td>
</tr>
`;

});
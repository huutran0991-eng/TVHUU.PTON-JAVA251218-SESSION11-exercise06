// let a = prompt("Mời bạn nhập vào số a");
// let b = prompt("Mời bạn nhập vào số b");
// let phepTinh = prompt("Mời bạn nhập phép tính (+,-,*,/)");
// let ketQua;
// if(phepTinh == "-"){
//     ketQua = a - b;
// } else if(phepTinh == "+"){
//     ketQua = a + b;
// } else if(phepTinh == "*"){
//     ketQua = a * b;
// } else if(phepTinh == "/"){
//     ketQua =  a / b;
// }
// alert("Kết quả của phép tính trên là : a " + phepTinh + "b =" + ketQua );

let a = Number(prompt("Mời bạn nhập số a"));
let b = Number(prompt("Mời bạn nhập số b"));

let phepTinh = prompt("Mời bạn nhập phép tính (+, -, *, /)");

let ketQua;

if(phepTinh == "+"){
    ketQua = a + b;
}
else if(phepTinh == "-"){
    ketQua = a - b;
}
else if(phepTinh == "*"){
    ketQua = a * b;
}
else if(phepTinh == "/"){
    ketQua = a / b;
}

alert("Kết quả của phép tính trên: a " + phepTinh + " b = " + ketQua);
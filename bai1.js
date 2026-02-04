let students =["Quý","Nam","Lan","Hùng","Nam"]; 
let found = false ; 

console.log("Đảo ngược thứ tự tên trong mảng "+students.reverse());

if(students.includes("Lan")){
    console.log("Tên Lan tồn tại trong mảng");
    found=true ; 
    
}
if(!found){
    console.log("Tên Lan không tồn tại trong mảng");
    
}
let check = students.indexOf("Nam"); 

if(check==-1){
    console.log("Không tìm thấy tên trong mảng");
    
}else{
    console.log("Vị trí của Nam trong mảng là: "+check);
    
}
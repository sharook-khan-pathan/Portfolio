function toggleHandler() {
    document.getElementById('sidebar').classList.add('active');
}
document.getElementById('closeBtn').onclick = function() {
    document.getElementById('sidebar').classList.remove('active');
};
const closeBtn = document.getElementById('closeBtn');
function toggleHandler(){
    let sideBar= document.getElementById("sidebar");
    sideBar.classList.toggle("show");
}
window.addEventListener('resize',function hide(){
    let sideBar= document.getElementById("sidebar");
    if(window.innerWidth > 768){
    sideBar.classList.remove("show");
}
})
closeBtn.addEventListener('click', () => {
        sideBar.classList.remove('show');
});
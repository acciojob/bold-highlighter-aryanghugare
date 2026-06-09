
const strongWords = document.querySelectorAll("strong") ;

function highlight() {
    //Write your code here
	
strongWords.forEach((ele)=>{
	ele.classList.add('hi') ;
})

}


function return_normal() {
    //Write your code here
strongWords.forEach((ele)=>{
	ele.classList.remove('hi') ;
})
    
}

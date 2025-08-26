// const { createElement } = require("react")

let all=[
    ["img1.jpg","img2.jpg","img3.jpg"],
    ["img4.jpg","img5.jpg","img6.jpg"],
    ["img7.jpg","img8.jpg"],
    ["img9.jpg","img10.jpg","img11.jpg"]
]

const imagegallary=document.querySelector(".gallary-image-container")
const buttongallary=document.querySelector(".gallary-filter-container")
const allbtn=buttongallary.children[0]
const clothsbtn=buttongallary.children[1]
const watchesbtn=buttongallary.children[2]
const footwearbtn=buttongallary.children[3]
const bagsbtn=buttongallary.children[4]

function deleteallitemfromgallary()
{
    while(imagegallary.children[0]!=null)
    {
        let item=imagegallary.children[0]
        imagegallary.removeChild(item)
    }
}

function deleteclickedcolor()
{
    allbtn.style.backgroundColor='rgb(37,36,35)'
    allbtn.style.color='rgb(248,238,238)'

    clothsbtn.style.backgroundColor='rgb(37,36,35)'
    clothsbtn.style.color='rgb(248,238,238)'

    watchesbtn.style.backgroundColor='rgb(37,36,35)'
    watchesbtn.style.color='rgb(248,238,238)'

    footwearbtn.style.backgroundColor='rgb(37,36,35)'
    footwearbtn.style.color='rgb(248,238,238)'

    bagsbtn.style.backgroundColor='rgb(37,36,35)'
    bagsbtn.style.color='rgb(248,238,238)'
}
deleteallitemfromgallary()
deleteclickedcolor()
addallitemingallary()
// addselecteditemingallary(1)

allbtn.addEventListener("click",()=>{
    

    deleteallitemfromgallary()
    deleteclickedcolor()
    addallitemingallary()
    
})

clothsbtn.addEventListener("click",()=>{
    deleteclickedcolor()
    clothsbtn.style.backgroundColor='rgb(230,227,223)'
    clothsbtn.style.color='black'
    deleteallitemfromgallary()
    addselecteditemingallary(0)
})

footwearbtn.addEventListener("click",()=>{
    deleteclickedcolor()
    footwearbtn.style.backgroundColor='rgb(230,227,223)'
    footwearbtn.style.color='black'
    deleteallitemfromgallary()
    addselecteditemingallary(2)
})

watchesbtn.addEventListener("click",()=>{
    deleteclickedcolor()
    watchesbtn.style.backgroundColor='rgb(230,227,223)'
    watchesbtn.style.color='black'
    deleteallitemfromgallary()
    addselecteditemingallary(1)
})

bagsbtn.addEventListener("click",()=>{
    deleteclickedcolor()
    bagsbtn.style.backgroundColor='rgb(230,227,223)'
    bagsbtn.style.color='black'
    deleteallitemfromgallary()
    addselecteditemingallary(3)
})







function addallitemingallary()
{
    allbtn.style.backgroundColor='rgb(230,227,223)'
    allbtn.style.color='black'
    all.forEach((e)=>{
    e.forEach((f)=>{
        let imgouterdiv=document.createElement("div")
        imgouterdiv.className="gallary-item"
       let img= document.createElement("img")
       img.src="./images/"+f
       imgouterdiv.appendChild(img)
       imagegallary.appendChild(imgouterdiv)
    })
})
}


function addselecteditemingallary(indx)
{
    all.forEach((e,i)=>{
        if(i==indx)
        {
    e.forEach((f)=>{
        let imgouterdiv=document.createElement("div")
        imgouterdiv.className="gallary-item"
       let img= document.createElement("img")
       img.src="./images/"+f
       imgouterdiv.appendChild(img)
       imagegallary.appendChild(imgouterdiv)
    })
}
})
}


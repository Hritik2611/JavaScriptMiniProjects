// console.log('hey there, i am your hold adn dost hritik')


// let p1 = fetch("https://randomuser.me/api/?results=50")

// let p2 = p1.then((response)=>{
//     return response.json();
    
// }, 2000)

// console.log(p2)

// console.log('hey hey my friend')

fetch("https://randomuser.me/api/?results=50")
.then((response) =>{
    return response.json();
}).then((data)=>{
    console.log(data);

    const first = document.querySelector('#data');
    const picture = document.createElement('img');

    img.src = data[0].picture;
    first.append(picture);
})



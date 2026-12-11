let video=document.querySelector('video')
if(video){
    video.muted=true
    video.play().catch(function(){})
}

let links=document.querySelectorAll('.navigation a')
for(let i=0;i<links.length;i++){
    if(links[i].pathname==location.pathname || location.pathname.endsWith('/') && links[i].getAttribute('href')=='index.html'){
        links[i].classList.add('active')
    }
}

let elements=document.querySelectorAll('.navigation a,.cards a,.recept-container_2-mast a')
for(let i=0;i<elements.length;i++){
    elements[i].onmouseenter=function(){
        this.style.backgroundColor='#754321'
    }
    elements[i].onmouseleave=function(){
        this.style.backgroundColor=''
    }
}

let photos=document.querySelectorAll('.galereja-container-photo img')
let photo=document.querySelector('#photo')
let bigPhoto=document.querySelector('#big-photo')
for(let i=0;i<photos.length;i++){
    photos[i].onclick=function(){
        bigPhoto.src=this.src
        bigPhoto.alt=this.alt
        photo.showModal()
    }
}
if(photo){
    photo.onclick=function(){
        photo.close()
    }
}

let form=document.querySelector('#note-form')
let name=document.querySelector('#note-name')
let rating=document.querySelector('#note-rating')
let note=document.querySelector('#recipe-note')
let result=document.querySelector('#note-result')
let removeNote=document.querySelector('#delete-note')

if(form){
    try{
        name.value=localStorage.getItem('pirog-name') || ''
        rating.value=localStorage.getItem('pirog-rating') || ''
        note.value=localStorage.getItem('pirog-note') || ''
    }catch(error){
        result.textContent='Сохранение недоступно'
    }

    form.onsubmit=function(event){
        event.preventDefault()

        if(name.value.trim()=='' || rating.value=='' || note.value.trim()==''){
            result.textContent='Заполните все три поля'
            return
        }

        try{
            localStorage.setItem('pirog-name',name.value)
            localStorage.setItem('pirog-rating',rating.value)
            localStorage.setItem('pirog-note',note.value)
            result.textContent='Сохранено: '+dayjs().format('DD.MM.YYYY HH:mm')
        }catch(error){
            result.textContent='Не удалось сохранить'
        }
    }

    removeNote.onclick=function(){
        try{
            localStorage.removeItem('pirog-name')
            localStorage.removeItem('pirog-rating')
            localStorage.removeItem('pirog-note')
            name.value=''
            rating.value=''
            note.value=''
            result.textContent='Заметка удалена'
        }catch(error){
            result.textContent='Не удалось удалить'
        }
    }
}

let button=document.querySelector('#location-button')
let distanceResult=document.querySelector('#location-result')
let map=document.querySelector('#location-map')

if(map){
    map.hidden=true
}

if(distanceResult && distanceResult.nextElementSibling && distanceResult.nextElementSibling.tagName=='P'){
    distanceResult.nextElementSibling.hidden=true
}

if(button){
    button.onclick=function(){
        if(!navigator.geolocation){
            distanceResult.textContent='Геолокация недоступна'
            return
        }

        navigator.geolocation.getCurrentPosition(function(position){
            let rad=Math.PI/180
            let lat=position.coords.latitude*rad
            let lon=position.coords.longitude*rad

            let a=Math.sin((57.44502*rad-lat)/2)**2+
                Math.cos(lat)*Math.cos(57.44502*rad)*
                Math.sin((42.16697*rad-lon)/2)**2

            let km=6371*2*Math.asin(Math.sqrt(Math.min(1,Math.max(0,a))))

            distanceResult.textContent='Дорога по прямой: '+km.toFixed(1)+' км (фактическое расстояние может быть больше)'
        },function(){
            distanceResult.textContent='Не удалось определить местоположение'
        },{timeout:10000})
    }
}

let dates=document.querySelectorAll('.date')
let today=new Date()

for(let i=0;i<dates.length;i++){
    dates[i].textContent=today.toLocaleDateString('ru-RU')
}
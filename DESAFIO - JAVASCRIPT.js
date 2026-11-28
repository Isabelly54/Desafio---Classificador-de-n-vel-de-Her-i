let experiencia = 7000
let heroi = 'Isabelly'

if(experiencia <= 1000)
	{console.log("O Herói de nome " + heroi +" está no nível de Ferro")}

else if(experiencia >= 1001 && experiencia <= 2000)
	{console.log("O Herói de nome" + heroi +" está no nível de Bronze")}

else if(experiencia >= 2001 && experiencia <= 5000)
	{console.log("O Herói de nome " + heroi +" está no nível de Prata")}

else if(experiencia >= 5001 && experiencia <= 7000)
	{console.log('O Herói de nome ' + heroi + ' está no nível de Ouro')}

else if(experiencia >= 7001 && experiencia <= 8000)
	{console.log('O Herói de nome ' + heroi + ' está no nível de Platina')}
    
else if(experiencia >= 8001 && experiencia <= 9000)
	{console.log('O Herói de nome ' + heroi + ' está no nível de Ascendente')}
    
else if(experiencia >= 9001 && experiencia <= 10000)
	{console.log('O Herói de nome ' + heroi + ' está no nível de Imortal')}
    
else{console.log('O Herói de nome ' + heroi + ' está no nível de Radiante')}

switch(true){
	case experiencia <= 1000:console.log('O Herói de nome ' + heroi + 'está no nível de Ferro')
    break
    
    case experiencia >= 1001 && experiencia <= 2000:console.log("O Herói de nome " + heroi + " está no nível de Bronze")
    break
    
    case experiencia >= 2001 && experiencia <= 5000:console.log("O Herói de nome " + heroi +" está no nível de Prata")
    break

	case experiencia >= 5001 && experiencia <= 7000:console.log('O Herói de nome ' + heroi + ' está no nível de Ouro')
    break
    
    case experiencia >= 7001 && experiencia <= 8000:console.log('O Herói de nome ' + heroi + ' está no nível de Platina')
    break
    
    case experiencia >= 8001 && experiencia <= 9000:console.log('O Herói de nome ' + heroi + ' está no nível de Ascendente')
    break
    
    case experiencia >= 9001 && experiencia <= 10000:console.log('O Herói de nome ' + heroi + ' está no nível de Imortal')
    break
    
    default:console.log('O Herói de nome ' + heroi + ' está no nível de Radiante')
}
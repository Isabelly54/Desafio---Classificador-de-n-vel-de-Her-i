experiencia = 7000
heroi = 'Isabelly'

if experiencia <= 1000:
	print("O Herói de nome " + heroi +" está no nível de Ferro")

elif experiencia >= 1001 and experiencia <= 2000:
	print("O Herói de nome" + heroi +" está no nível de Bronze")

elif experiencia >= 2001 and experiencia <= 5000:
	print("O Herói de nome " + heroi +" está no nível de Prata")

elif experiencia >= 5001 and experiencia <= 7000:
	print('O Herói de nome ' + heroi + ' está no nível de Ouro')

elif experiencia >= 7001 and experiencia <= 8000:
	print('O Herói de nome ' + heroi + ' está no nível de Platina')
    
elif experiencia >= 8001 and experiencia <= 9000:
	print('O Herói de nome ' + heroi + ' está no nível de Ascendente')
    
elif experiencia >= 9001 and experiencia <= 10000:
	print('O Herói de nome ' + heroi + ' está no nível de Imortal')
    
else: print('O Herói de nome ' + heroi + ' está no nível de Radiante')


match experiencia:
    case xp if xp <= 1000:
        print("O Herói de nome " + heroi +" está no nível de Ferro")
    case xp if 1001 <= xp <= 2000:
        print("O Herói de nome" + heroi +" está no nível de Bronze")
    case xp if 2001 <= xp <= 5000:
        print("O Herói de nome " + heroi +" está no nível de Prata")
    case xp if 5001 <= xp <= 7000:
        print('O Herói de nome ' + heroi + ' está no nível de Ouro')
    case xp if 7001 <= xp <= 8000:
        print('O Herói de nome ' + heroi + ' está no nível de Platina')
    case xp if 8001 <= xp <= 9000:
        print('O Herói de nome ' + heroi + ' está no nível de Ascendente')
    case xp if 9001 <= xp <= 10000:
        print('O Herói de nome ' + heroi + ' está no nível de Imortal')
    case _:
        print('O Herói de nome ' + heroi + ' está no nível de Radiante')
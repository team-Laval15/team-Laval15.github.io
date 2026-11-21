#EX 1

def print_lines(liste_de_listes):
    for i in range (0, len(liste_de_listes), 1):
                    print(liste_de_listes[i])

liste_de_listes = ([[1, 2, 3], [4, 5], [6]])
print(print_lines(liste_de_listes))


#EX 2 

def contient_impair(liste):
    for element in liste:
        for element2 in element:
            #print(element)
            #print(element2)
            if element2 % 2 != 0 :
                return True
    return False

liste = [[2, 4, 6], [3, 4, 8]]
print(contient_impair(liste))


#EX 3
"""
def position_dans_liste(liste, valeur):
    liste_final = [] * len(liste)
    for element in liste:
        sous_liste = [] * len(liste)
        for element2 in element:
            #print(sous_liste)
            if element2 == valeur:
                sous_liste.append('True')
            else:
                sous_liste.append('False')
        liste_final.append(sous_liste)
    return liste_final

liste =  [[0, 1, 5],[1, 4, 6],[0, 2, 0]]
valeur = 1
print(position_dans_liste(liste, valeur))
"""

#EX 4

"""
def contient_charlie(liste):
    for element in liste:
        for element2 in element:
            #print(element)
            #print(element2)
            if element2 == 'Charlie' :
                return True
    return False

liste = [["Riri", "Fifi", "Loulou"], ["Charlie", "Georgio", "Valéry"], ["Franz"]]
print(contient_charlie(liste))
"""

#EX 5
"""
def contient_e(liste):
    for element in liste:
        for element2 in element:
            #print(element)
            #print(element2)
            if 'e' in element2 :
                return True
    return False

liste = [["Riri", "Fifi", "Loulou"], ["Charlie", "Georgio", "Valéry"], ["Franz"]]
print(contient_e(liste))
"""

#EX 6
"""
def position_dans_liste(liste, chaine):
    liste_final = [] * len(liste)
    for element in liste:
        sous_liste = [] * len(liste)
        for element2 in element:
            #print(sous_liste)
            if element2 == chaine:
                sous_liste.append('True')
            else:
                sous_liste.append('False')
        liste_final.append(sous_liste)
    return liste_final

liste = [["truc", "machin", "bidule"], ["bidule", "truc"], ["machin"]]
chaine = 'truc'
print(position_dans_liste(liste, chaine))
"""

#EX 7 
"""
def carre_de_zero(longueur):
    carre = [] * longueur 
    for i in range (0, longueur, 1):
        #print( longueur)
        sous_liste = [] 
        for i in range (0, longueur, 1):
            sous_liste.append(0)
            print(sous_liste)  
        carre.append(sous_liste)
        #print(carre)
    return carre

print(carre_de_zero(3))
"""

#EX 8 
"""
def rectangle_entier(nbr_colonne, nbr_ligne):
    rectangle = [] * nbr_colonne
    cpt=1
    for i in range (0, nbr_ligne, 1):
        sous_liste = [] 
        for i in range (0, nbr_colonne, 1):
            sous_liste.append(cpt)
            cpt=cpt+1
            print(sous_liste)  
        rectangle.append(sous_liste)
    return rectangle

print(rectangle_entier(3,2))
"""

#EX 9 
"""
def triangle_entier(nbr_ligne):
    triangle = [] 
    cpt=1 
    cpt_tour=1
    for i in range (0, nbr_ligne, 1):
        sous_liste = [] 
        for i in range (0, cpt_tour, 1):
            sous_liste.append(cpt)
            cpt=cpt+1
        cpt_tour=cpt_tour+1
        triangle.append(sous_liste)
    return triangle

print(triangle_entier(4))
"""
#EX 10

def cible(longueur):
    cible = [] 
    for i in range (0, longueur, 1):
        sous_liste = [] 
        for i in range (0, longueur, 1):
            sous_liste.append(0)
            #print(sous_liste)  
        cible.append(sous_liste)
    return cible

print(cible(5))

#faire en plusieurs fois avec des boucles
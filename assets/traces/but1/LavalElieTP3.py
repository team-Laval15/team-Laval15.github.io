#EX 1
"""
def compte_a_rebours(n):
    for i in range (n+1,0,-1):
        if n > 0:
            res = i-1
            print(res)
            return compte_a_rebours(n-1)
        else:
            print(0)
"""
#print(compte_a_rebours(5))

#EX 2 
"""
def addition_recursive(nbr):
       if nbr == 0:
        return 0
       else:
             return nbr + addition_recursive(nbr-1)
"""     
#print(addition_recursive(5))
        
#EX 3 
"""
def factorielle(nbr):
    if nbr == 0:
        return 1
    else:
        return nbr * factorielle(nbr-1)
"""   
#print(factorielle(5))

#EX 4
"""
def compter_occurence(liste, element):
    res = 0
    for i in range (0,len(liste),1):
        if element == liste[i]:
            res = res + 1
        else:
            pass
    return res 
"""

#liste=[3,4,5,8,3,1,4,8,1]
#print(compter_occurence(liste, 3))

#EX 5      
"""
def maximum(liste):
   return liste.index(max(liste)) 
"""
#print(maximum([1,5,4,1,8,2])) 

#EX 6 
"""
def same_sign(liste1,liste2):
    liste_final = []
    for i in range (0, len(liste1),1):
        if liste1[i] > 0 and liste2[i] > 0 or liste1[i] > 0 and liste2[i] < 0:
            liste_final.append(1)
        else:
            liste_final.append(-1)
    return liste_final

liste1=[-1,5,-9,-40]
liste2=[1,5,8,-4]
print(same_sign(liste1,liste2))
"""

#EX 7 
"""
def shift(liste):
    return [liste[-1]] + liste[:-1]

liste = [1000,1,2,3]
print(shift(liste))
"""

#EX 8 
"""
def parity_sort(liste):
    pair = []
    impair = []
    for i in range (0, len(liste),1):
        if liste[i] % 2 == 0:
            pair.append(liste[i])
        else:
            impair.append(liste[i])
    return pair + impair 

liste = [1,2,3,4,5,6,7,8,10]
print(parity_sort(liste))
"""

#EX 9 
"""
def letters_to_words(liste):
    mot = ""
    for i in range (0, len(liste),1):
        mot = mot + liste[i]
    return mot
    
liste= ["p","l","a","c","a","r","d"]
print(letters_to_words(liste))


def stutter_word(liste1,liste2):
    res = ""
    if len(liste1) != len(liste2) :
        print("Erreur")
    else:
        for i in range (0, len(liste1),1):
            res += liste1[i] * liste2[i]
    return res

liste1 = ["a","b","c","d"]
liste2 = [2, 2, 3, 4]
print(stutter_word(liste1,liste2)) 


def word_to_letters(mot):
    liste = []
    for i in range(0,len(mot),1):
        liste.append(mot[i])
    return liste

mot = "placard"
print(word_to_letters(mot))


def letters(mot):
    liste = []
    for i in range(0,len(mot),1):
        if mot[i] in liste:
            pass
        else:
            liste.append(mot[i])
    return liste

mot = "placard"
print(letters(mot))
"""

#EX 10 
"""
def ceit (l , e ) :
    for el in l :
        if el == e :
            return True
    return False

liste = [3 , 5 , 1 , 9 , 2]
e = 9
r = ceit ( liste , e )
print ( r )
"""
#Ce bout de code nous dit si le nombre choisi est présent dans la liste donner.

#EX 11
"""
def tp (l , e ) :
    for i , el in enumerate ( l ) :
        if el == e :
            return i
    return -1

liste = [3 , 5 , 1 , 9 , 2]
er = 9
r = tp ( liste , er )

if r != -1:
    print ( f " position { r }. " )
else :
    print (f"ras")
"""
#Ce bout de code nous donne la position du chiffre si il est dans la liste sinon on nous retourne "ras".

#EX  12
"""
def co (l , e ) :
    c = 0
    for elem in l :
        if elem == e :
            c += 1
    return c

l = [3 , 5 , 3 , 2 , 3 , 1 , 9 , 3]
e = 3
r = co (l , e )

print (f"{r}")
"""
#Ce bout de code nous donne le nombre de fois où le chiffre donné est dans la liste.

#EX 13
"""
def af (l , f ) :
    r = []
    for elem in l :
        r . append ( f ( elem ) )
    return r

def c ( x ) :
    return x * x


l = [1 , 2 , 3 , 4 , 5]
nl = af (l , c )

print (f"{l}")
print (f"{nl}")
"""
#Ce bout de code nous donne une liste avec le  carré de chaque nombre de la liste donner.

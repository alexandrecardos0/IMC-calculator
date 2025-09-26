import { Iceberg_400Regular, useFonts } from '@expo-google-fonts/iceberg';
import { useState } from 'react';
import { Button, Keyboard, Text, TextInput, View } from "react-native";
import styles from "../src/styles/imc.styles";


export default function Page (){
    const [fontsLoaded] = useFonts ({
        Iceberg_400Regular,
    });

    const [altura, setAltura] = useState ("");
    const [peso, setPeso] = useState ("");

    const [imc, setImc] = useState<number | null>(null)

    if (!fontsLoaded) {
        return null;
    }
    function getImcClassificacao(imc: number){
        if (imc < 18.5) return "Abaixo do Peso";
        if (imc < 25) return "Peso ideal";
        if (imc < 30) return "Sobrepeso";
        return "Obesidade";
    }   
    

    return (
        <View style={styles.container}>
            <Text style={[styles.title, { fontFamily: "Iceberg_400Regular" } ]}>IMC - Calculator</Text>
            <Text style={styles.texto} >Altura</Text> 
            <TextInput style={styles.input}
            keyboardType='numeric'
            value={altura}
            onChangeText={setAltura}
            placeholder='EX: 1.75'/>
            

            <Text style={styles.texto} >Peso</Text> 
            <TextInput style={styles.input}
            keyboardType='numeric'
            value={peso}
            onChangeText={setPeso}
            placeholder='Ex: 70'/>
            

            <Button 
            title='Calcular IMC'
            onPress={() =>{
                Keyboard.dismiss();
                const alturaNum = parseFloat(altura.replace(",","."));
                const pesoNum = parseFloat(peso.replace(",","."));
                if (alturaNum > 0 && pesoNum > 0) {
                const resultado = pesoNum / (alturaNum * alturaNum);
                setImc(Number(resultado.toFixed(2)));
            } else {
                setImc(null);
            }
                
        }}
                            
            />

        {imc !== null && (
            <>
            <Text style={styles.texto}>Seu IMC é: {imc}</Text>
            <Text style={styles.texto}>{getImcClassificacao(imc)}</Text>
            </>
        )}   


        </View>
    );
}
import { View, Text, Image, ScrollView } from "react-native";
import styles from "../css/homeStyle";

export default function Usuario() {
    return (
        <ScrollView>
            <View style={styles.container}>
                <Text style={styles.titulo}>Tela do usuario</Text>
                <View style={styles.contCard}>
                    <View style={styles.card}> </View>
                    <View style={styles.card}></View>
                </View>
                <View style={styles.contCard}>
                    <View style={styles.card}> </View>
                    <View style={styles.card}></View>
                </View>
            </View>
        </ScrollView>
    );
}
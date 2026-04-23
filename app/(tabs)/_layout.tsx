import { AntDesign, Feather, Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import React from "react";

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ 
        tabBarStyle:{
            backgroundColor: '#e3ceff',
            height:100,
            alignItems: 'center'        
        },
        tabBarLabelStyle:{
            fontSize:14,
            fontWeight:'bold'
        },
        headerShown: true,
        tabBarActiveTintColor: '#353536', // Cor da aba selecionada (Azul)
        tabBarInactiveTintColor: '#9ca3af', // Cor da aba inativa (Cinza)
        }}>
      <Tabs.Screen
        name="index"
        options={{ 
            title: "Seja bem-vindo ao meu app",
            tabBarIcon: ({ color }) => <Ionicons name="home" size={24} color={color} />,
            tabBarBadge:2
         }}
      />
      <Tabs.Screen
        name="perfil"
        options={{ 
            title: "Perfil", 
            tabBarIcon: ({ color }) => <AntDesign name="car" size={24} color="black" />
        }}
      />
      <Tabs.Screen
        name="Usuario"
        options={{ 
            title: "Usuario", 
            tabBarIcon: ({ color }) => <Feather name="user" size={24} color="black" />
        }}
        />
    </Tabs>
  );
}
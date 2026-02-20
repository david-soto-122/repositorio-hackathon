import React, { useState } from 'react';
import { View, FlatList, StyleSheet, SafeAreaView,TextInput,TouchableOpacity,Text, Alert,ScrollView,  } from 'react-native';
import { SONGS } from '../data/mockdata';
import SongItem from '../components/Songitem';

const PlaylistScreen = () => {
  const [artist, setartist] = useState("");
  const [song, setsong] = useState("");
  // Estado local para manejar la lista dinámica
  const [playlist, setPlaylist] = useState(SONGS);
 const deleteSong = (id) => {
  // Correcto: Crear una nueva copia del estado filtrada
  setPlaylist(currentSongs => currentSongs.filter(song => song.id !== id));
};
  // Función para renderizar cada ítem (optimizada)
  const renderSong = ({ item }) => (
    <SongItem
      title={item.title}
      artist={item.artist}
      cover={item.cover}
      onDelete={() => deleteSong(item.id)} // Pasaremos esta función en la Fase 3
    />
  );
  const addsong=()=>{
  if(song && artist){
    let idn=(Date.now().toString())
    const nuevoObjeto={ id: idn, title: song, artist: artist}
    setPlaylist(canciones=>[nuevoObjeto, ...canciones])
  }else{
  Alert.alert("completa correctamente los campos")}
  }

  return (
    <SafeAreaView style={styles.screen}>
    <View style={styles.barra}>
    <View style={styles.inputs}>
    <TextInput style={styles.in1} placeholder="artista" onChangeText={(artista)=>setartist(artista)}/>
    <TextInput style={styles.in1} placeholder="cancion"  onChangeText={(cancion)=>setsong(cancion)}/>
    </View>
    <TouchableOpacity style={styles.boton} onPress={addsong}><Text style={styles.bt}>anadir cancion</Text></TouchableOpacity>
    </View>
      <FlatList 
        data={playlist}
        renderItem={renderSong}
        keyExtractor={item => item.id} // Vital para el rendimiento
        ItemSeparatorComponent={() => (
    <View style={{ height: 1, backgroundColor: '#ccc', marginHorizontal: 10 }} />)}
    ListEmptyComponent={() => (
    <View style={{ padding: 20, alignItems: 'center' }}>
      <Text style={{ fontSize: 16, color: 'gray' }}>No hay música en el sistema</Text>
    </View>
  )}
      />

    </SafeAreaView>
  );
};
const styles=StyleSheet.create({
  screen:{backgroundColor:"#1C1A1A",flex:1},

  boton:{backgroundColor:"#48C41A",width:"35%",height:'30%',marginTop:40},

  barra:{position:"sticky",
  flexDirection:"row",
  justifyContent:'spaceBetween',
  marginTop:20,
  margin:10,
  backgroundColor:'#2B2828'
  },

  inputs:{},

  in1:{width:150,backgroundColor:"#423E3E",marginBottom:2},

  bt:{color:"#89FF5E",
  fontWeight:'bold'}

})
export default PlaylistScreen;
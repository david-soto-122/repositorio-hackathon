import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

// Recibimos datos y funciones (callbacks) vía Props
const SongItem = ({ title, artist, cover, onDelete }) => {
  return (
    <View style={styles.container}>
      <Image source={{ uri: cover }} style={styles.cover} />
      <View style={styles.info}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.artist}>{artist}</Text>
      </View>
      {/* La función onDelete viene del padre, el hijo solo la ejecuta */}
      <TouchableOpacity onPress={onDelete} style={styles.deleteBtn}>
        <Text style={styles.deleteText}>X</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container:{},
  cover:{},
  info:{},
  title:{},
  artist:{},
  deleteBtn:{},
  deleteText:{}

});

export default SongItem;
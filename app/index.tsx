import React, {useState} from 'react';
import { Text, View, TouchableOpacity, StyleSheet, ScrollView, FlatList } from "react-native";
import { useRouter } from 'expo-router';

const router = useRouter();

type catData = {
  id: number;
  title: string;
};

const DATA = [
  {
    id: 0,
    title: '自訂 +',
  },
  {
    id: 1,
    title: 'First Item',
  },
  {
    id: 2,
    title: 'Second Item',
  },
  {
    id: 3,
    title: 'Third Item',
  },
];

type ItemProps = {id: number, title: string};

const Item = ({id, title}: ItemProps) => (
  <TouchableOpacity
    style={[
      styles.catButtonContainer,
      id === 0 && styles.catFirstButtonContainer // Apply specific style if it's the first item
    ]}
    onPress={() => {
      if (id === 0){
        router.push('/customList');
      }
    }}
  >
    <Text style={styles.catButtonText}>{title}</Text>
  </TouchableOpacity>
);


export default function Index() {
  const router = useRouter();

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor:"#dfe4ea"
      }}
    >
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        }}
      />
      <View
        style={{
          flex: 5,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <TouchableOpacity style={styles.startButtonContainer} onPress={() => router.push('/play')}>
          <Text style={styles.startButtonText}>開始</Text>
        </TouchableOpacity>
      </View>
      <View
        style={styles.catContainer}
      >
        <FlatList
          data={DATA}
          horizontal={true}
          renderItem={({item}) => <Item id={item.id} title={item.title} />}
          keyExtractor={item => item.id}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  startButtonContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ff4757',
    height: 100,
    width: 300,
    borderRadius: 10,
  },
  startButtonText: {
    fontSize: 32,
    fontWeight: 'bold',
    fontFamily: 'chinese',
    color: '#fff',
  },
  catContainer: {
    flex: 3,
    width: '100%'
  },
  catButtonContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    height: 80,
    width: 200,
    borderRadius: 10,
    borderColor: '#57606f',
    borderWidth: 1,
    marginRight: 15
  },
  catFirstButtonContainer: {
    marginLeft: 30
  },
  catButtonText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#57606f'
  },
});

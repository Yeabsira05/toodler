import { useToodlerStore } from '@/stores/use-toodler-store';
import { Stack, useLocalSearchParams } from 'expo-router';
import { ScrollView, Text, View } from 'react-native';
import styles from './style';

export function Board() {
    const { id } = useLocalSearchParams<{ id: string}>(); // gets id from URL
    const boardId = Number(id); // '1' as text -> 1 as nr

    const boards = useToodlerStore((state) => state.boards);
    const allLists = useToodlerStore((state) => state.lists)
    const allTasks = useToodlerStore((state) => state.tasks)

    // finds board and lists that match given id, find = first, filter = every
    const board = boards.find((b) => b.id === boardId);
    const lists = allLists.filter((l) => l.boardId === boardId);

    if (!board) { // id not valid, or some other reason that there's no board
        return <Text>Board not found</Text>
    }
    
    // we use ScrollView to scroll through lists, whoosh
    // map makes the lists in the data into little boxes on the screen
    return (
        <ScrollView style={styles.container}> 
            <Stack.Screen options={{ title: board.name}} />
            {lists.map((list) => (
                <View key={ list.id } style={[styles.list, { backgroundColor: list.color }]}>
                    <Text style={styles.listName}>{list.name}</Text>
                </View>
            ))}
        </ScrollView>
    );
}

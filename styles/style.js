import {StyleSheet} from 'react-native';

export const styles = StyleSheet.create({
    background: {
        backgroundColor: "#FBD5ED",
        height: '100%'
    },
    container: {
        marginInline: 20,
        marginTop: 50,
        marginBottom: 20,
        backgroundColor: "#fafafa",
        borderRadius: 10,
        height: 500,
        minHeight: 400,
        padding: 15,
    },
    title: {
        fontSize: 25,
        fontWeight: 900,
        color: "#53424D",
        marginBottom: 10
    },
    row: {
        flex: 1,
        flexDirection: "row",
    },
    sb: {
        justifyContent:"space-between"
    },
    text: {
        color: '#8E6780',
        fontSize: 18,
        fontWeight: 'bold'
    },
    buttonSpace: {
        marginInline: 20,
        marginBottom: 50,
        flex: 1,
        gap: 20
    },
    button: {
        width: '50%',
        height: 100,
        flex: 1,
        backgroundColor: "#fafafa",
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 10
    },
    clientName: {
        position: "absolute",
        marginTop: 20,
        color: "#E279BD",
        fontWeight: "bold"
    }
});
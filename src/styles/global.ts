import { themes } from "@/constants/Colors";
import { StyleSheet } from "react-native";

export const globalStyles = (theme: typeof themes.light) => StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.background,
    },
    content: {
        flexGrow: 1,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 56,
    },
    link: {
        color: 'blue',
        padding: 2,
    },
    title: {
        color: theme.primary,
        fontWeight: 500,
    }
})
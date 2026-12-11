import { ButtonIcon } from "@/components/button-icon";
import { Header } from "@/components/header";
import { Title } from "@/components/title";
import { View } from "react-native";

export default function Index() {
    return (
        <View style={{ flex: 1, padding: 32, paddingTop: 54 }}>
            <Header>
                <ButtonIcon
                    name="add-circle"
                    accessibilityRole="button"
                    accessibilityLabel="Ir para Produto"
                />
                <Title>Home</Title>
            </Header>
        </View>
    );
}
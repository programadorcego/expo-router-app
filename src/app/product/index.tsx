import { ButtonIcon } from "@/components/button-icon";
import { Header } from "@/components/header";
import { Title } from "@/components/title";
import { View } from "react-native";

export default function Product() {
    return (
        <View style={{ flex: 1, padding: 32, paddingTop: 54 }}>
            <Header>
                <ButtonIcon
                    name="arrow-circle-left"
                    accessibilityRole="button"
                    accessibilityLabel="Voltar"
                />
                <Title>Produto</Title>
            </Header>
        </View>
    );
}
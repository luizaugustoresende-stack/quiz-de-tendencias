import { Text, View, Button, Linking } from "react-native";

export default function App() {
  return (
    <View style={{ padding: 30, marginTop: 40 }}>
      <Text style={{ fontSize: 24, marginBottom: 20 }}>
        Quiz de Tendências
      </Text>

      <Text style={{ marginBottom: 20 }}>
        Plataforma de pesquisa de tendências sobre eventos futuros.
        A participação não garante retorno financeiro.
      </Text>

      <Text style={{ fontWeight: "bold", marginBottom: 10 }}>
        Quem vencerá o próximo evento?
      </Text>

      <Button title="Opção A" onPress={() => alert("Resposta registrada")} />
      <Button title="Opção B" onPress={() => alert("Resposta registrada")} />

      <View style={{ marginTop: 20 }}>
        <Button
          title="Participar – R$ 2,00 (Pix / Mercado Pago)"
          onPress={() =>
            Linking.openURL("https://www.mercadopago.com.br/")
          }
        />
      </View>
    </View>
  );
}

import {Text, View} from "react-native";
import {KeyboardProvider, KeyboardAvoidingView} from "react-native-keyboard-controller";

function App() {

    return (
        <KeyboardProvider>
            <KeyboardAvoidingView>
                <View style={{flex: 1, justifyContent: "center", alignItems: "center"}}>
                    <Text>Example Content</Text>
                </View>
            </KeyboardAvoidingView>
        </KeyboardProvider>
    );
}

export default App;

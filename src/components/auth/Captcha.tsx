
import { View } from "react-native";
import { WebView } from "react-native-webview";

type Props = {
  onToken: (token: string | null) => void;
};

const SITE_KEY = process.env.EXPO_PUBLIC_TURNSTILE_SITE_KEY!;

const html = `
<!DOCTYPE html>
<html>
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <script src="https://challenges.cloudflare.com/turnstile/v0/api.js?onload=onTurnstileLoad" async defer></script>
</head>
<body style="margin:0; display:flex; justify-content:center;">
  <div id="box"></div>

  <script>
    function onTurnstileLoad() {
      turnstile.render("#box", {
        sitekey: "${SITE_KEY}",
        callback: function(token) {
          window.ReactNativeWebView.postMessage(token);
        },
        "expired-callback": function() {
          window.ReactNativeWebView.postMessage("");
        },
        "error-callback": function() {
          window.ReactNativeWebView.postMessage("");
        }
      });
    }
  </script>
</body>
</html>
`;

export function Captcha({ onToken }: Props) {
  return (
    <View style={{ height: 70, width: 300 }}>
      <WebView
        originWhitelist={["*"]}
        source={{
          html,
          baseUrl: "https://mivon.site",
        }}
        onMessage={(event) => {
          onToken(event.nativeEvent.data || null);
        }}
        style={{ backgroundColor: "transparent" }}
      />
    </View>
  );
}

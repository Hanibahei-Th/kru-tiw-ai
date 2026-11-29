import { Linking, Pressable, ScrollView, Text, View } from "react-native";
import { router } from "expo-router";

type DemoApp = {
  id: string;
  name: string;
  description: string;
  category: string;
  icon: string;
  available: boolean;
  destination: { type: "route" | "url"; href: string };
};

// Add future demos here. Use a route for screens in this Expo app, or a URL
// for a separately hosted web app.
const DEMO_APPS: DemoApp[] = [
  {
    id: "kru-tiw-ai",
    name: "ครูติว AI",
    description: "ถ่ายหรือเลือกรูปโจทย์ แล้วเรียนรู้วิธีคิดทีละขั้นพร้อมคำใบ้",
    category: "การเรียนรู้",
    icon: "🌟",
    available: true,
    destination: { type: "route", href: "/home" },
  },
];

function openDemo(app: DemoApp) {
  if (!app.available) return;

  if (app.destination.type === "url") {
    void Linking.openURL(app.destination.href);
    return;
  }

  router.push(app.destination.href as never);
}

export default function Index() {
  const availableCount = DEMO_APPS.filter((app) => app.available).length;

  return (
    <ScrollView
      className="flex-1 bg-background"
      contentContainerClassName="items-center px-4 pb-12 pt-8 md:px-8 md:pt-12"
    >
      <View className="w-full max-w-5xl gap-8">
        <View className="flex-row items-center gap-3">
          <View className="h-11 w-11 items-center justify-center rounded-2xl bg-secondary">
            <Text className="text-2xl">🧪</Text>
          </View>
          <View>
            <Text className="text-base font-extrabold text-foreground">Tiw Lab</Text>
            <Text className="text-xs text-muted-foreground">พื้นที่ทดลองใช้แอป</Text>
          </View>
        </View>

        <View className="gap-5 rounded-[32px] bg-secondary px-6 py-8 md:px-10 md:py-10">
          <View className="self-start rounded-full bg-card px-3 py-1.5">
            <Text className="text-xs font-bold text-foreground">
              {availableCount} แอปพร้อมทดลอง
            </Text>
          </View>
          <View className="max-w-2xl gap-3">
            <Text className="text-3xl font-extrabold leading-tight text-foreground md:text-5xl">
              ลองใช้แอปของเรา
            </Text>
            <Text className="text-base leading-7 text-muted-foreground md:text-lg">
              ทดลองฟีเจอร์จริงได้จากหน้าเว็บ เลือกแอปที่สนใจแล้วเริ่มใช้งานได้เลย
            </Text>
          </View>
        </View>

        <View className="gap-4">
          <View className="gap-1">
            <Text className="text-xl font-extrabold text-foreground">แอปที่เปิดให้ทดลอง</Text>
            <Text className="text-sm text-muted-foreground">
              เลือกแอปเพื่อเปิดใช้งานบนเว็บ
            </Text>
          </View>

          <View className="flex-row flex-wrap gap-4">
            {DEMO_APPS.map((app) => (
              <Pressable
                key={app.id}
                accessibilityRole="button"
                accessibilityLabel={app.available ? `ทดลองใช้ ${app.name}` : `${app.name} เร็ว ๆ นี้`}
                disabled={!app.available}
                onPress={() => openDemo(app)}
                className={`w-full rounded-[28px] border border-border bg-card p-5 shadow-sm md:w-[calc(50%-8px)] ${app.available ? "active:opacity-80" : "opacity-60"}`}
              >
                <View className="flex-row items-start gap-4">
                  <View className="h-14 w-14 items-center justify-center rounded-2xl bg-secondary">
                    <Text className="text-3xl">{app.icon}</Text>
                  </View>
                  <View className="flex-1 gap-2">
                    <View className="flex-row flex-wrap items-center gap-2">
                      <Text className="text-lg font-extrabold text-foreground">{app.name}</Text>
                      <View className="rounded-full bg-secondary px-2.5 py-1">
                        <Text className="text-xs font-semibold text-foreground">{app.category}</Text>
                      </View>
                    </View>
                    <Text className="text-sm leading-6 text-muted-foreground">
                      {app.description}
                    </Text>
                    <Text className="pt-2 text-sm font-bold text-primary">
                      {app.available ? "ทดลองใช้แอป  →" : "เร็ว ๆ นี้"}
                    </Text>
                  </View>
                </View>
              </Pressable>
            ))}
          </View>
        </View>

        <View className="gap-2 rounded-3xl border border-border bg-card p-5">
          <Text className="font-bold text-foreground">กำลังมองหาอะไรอยู่?</Text>
          <Text className="text-sm leading-6 text-muted-foreground">
            หน้านี้ออกแบบให้เพิ่มแอปทดลองได้ภายหลัง โดยเพิ่มรายการในทะเบียนแอปด้านบน
            แล้วระบุหน้าภายในแอปหรือ URL ของเว็บแอป
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const app = Vue.createApp({
	data() {
		return {
			WelcomeBackGreeting: "歡迎回到本系統",
			avatar: "img/avatars/profile.jpg",
			user: "John",
			SignTip: "登入後繼續使用本系統",
			Email: "電子郵件信箱",
			EnterYourEmail: "請輸入您註冊的電子郵件信箱",
			Password: "密碼",
			EnterYourPassword: "請輸入您註冊時設定的密碼",
			ForgotPassword: "忘記密碼？",
			RememberMeNextTime: "記住此帳號",
			SignIn: "登入",
			NoAccount: "還沒有帳號？",
			SignUp: "註冊",
			GetStarted: "開始使用"
		}
	}
})

app.mount("#app")
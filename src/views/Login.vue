<script setup lang="ts">
import { signIn, signOut } from 'aws-amplify/auth';
import { ref } from 'vue';
import { useRouter } from 'vue-router';


const router = useRouter();

const username = ref('');
const password = ref('');

async function login() {
    if (!username.value || !password.value) {
        alert('ユーザー名とパスワードを入力してください');
        return;
    }
    try {
        console.log('サインアウト前');
        await signOut();
        console.log('サインアウト後');
        console.log('サインイン前');
        await signIn({
            username: username.value,//"s61.suzuki.1@kpost.kokubu.co.jp",
            password: password.value,//"sadaHIRO2o1o_",
        });
        console.log('サインイン成功！');
        // console.log('サインイン後');
        // console.log('セッション取得前');
        // const session = await fetchAuthSession();
        // console.log('セッション取得後');
        // console.log('トークン取得前');
        // const idToken = session.tokens?.idToken?.toString();
        // console.log('トークン取得後');
        // console.log(idToken);

        console.log('ダッシュボードへ遷移');
        router.push('/dashboard');   // ダッシュボードへ遷移
    } catch (error) {
        // サインイン失敗
        console.log('サインイン失敗！');
        console.error(`Sign in failed: ${error}`);
        if (error instanceof Error) {
            console.error(`認証エラー: ${error.name}`);
            alert(error.message);
        } else {
            console.error('予期せぬエラー！');
        }

        /*
        ★認証エラーのパターン（error.name）（未確認）
        ここら辺も確認する！！
        https://zenn.dev/miyatom/articles/85d681b12d95eb
        UserNotConfirmedException
         →　アカウントが確認済みではない場合
        NotAuthorizedException
         →　ユーザ名またはパスワードが間違っている場合
        UserNotFoundException
         →　ユーザが見つからない場合
        TooManyRequestsException
         →　リクエストが多すぎる場合
        */
    }
}
</script>

<template>
    <div class="login-container">
        <form @submit.prevent="login">
            <input v-model="username" placeholder="ユーザー名？？" />
            <input v-model="password" type="password" placeholder="パスワード？" />
            <button type="submit">ログイン</button>
        </form>
    </div>
</template>

<style scoped>
.login-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-top: 100px;
}

input {
    display: block;
    margin: 0.5rem;
}
</style>
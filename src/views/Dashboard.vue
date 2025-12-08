<script setup lang="ts">
import { fetchAuthSession, type AuthSession } from 'aws-amplify/auth';
import { ref } from 'vue';
import { onMounted } from 'vue'

const sleep = (ms: number) => new Promise((res) => setTimeout(res, ms));

// 認証付きAPI
const API_URL = 'https://api.tp3000.work/hoge/fuga/piyo';

let result = ref('');
result.value = '読み込み中...';

onMounted(async () => {
    console.log('ダッシュボードが読み込まれたぞ…！')
    try {
        // セッションからトークンを取得
        const session: AuthSession = await fetchAuthSession();
        if (!session.tokens?.idToken) {
            // トークン取得できず
            throw new Error('Unauthorized');
        }
        const idToken: string = session.tokens?.idToken?.toString();
        console.log(idToken);
        result.value = 'トークン取得完了！APIから取得中...';

        // 少し待ってから次へ行く
        await sleep(3000);

        // トークンを使って、API取得！
        const resText: string = await wgetCognitoAPI(idToken);

        // 結果を書き換える。
        result.value = resText;

        // 'Content-Type,X-Amz-Date,Authorization,X-Api-Key,X-Amz-Security-Token'

    } catch (error: unknown) {
        console.error(`error： ${error}`);
        if (error instanceof Error) {
            result.value = error.message;
        } else {
            result.value = String(error);
        }
    }
});

async function wgetCognitoAPI(idToken: string) {
    // トークンを使用して、認証付き API から取得する
    const response = await fetch(API_URL, {
        method: 'GET',
        headers: {
            'Authorization': idToken,
            'Content-Type': 'application/json'
        },
    });
    if (!response.ok) {
        throw new Error('APIエラー: ' + response.status);
    }
    const resText: string = await response.text();
    console.log(`resText: ${resText}`);
    return resText;
}

</script>

<template>
    <div class="page">
        <h1>Dashboard</h1>
        <p>ダッシュボードです。</p>
        <p>
            <code>
                {{ result }}
            </code>
        </p>

    </div>
</template>

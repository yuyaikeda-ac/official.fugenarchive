# 普賢岳アーカイブ運営委員会 公式サイト

普賢岳アーカイブ運営委員会（運営団体）の公式サイトです。HTML / CSS / JavaScript だけで作られた静的サイトで、お知らせ・行事・お問い合わせのデータは Firebase（Firestore）に保存されます。

※「普賢岳アーカイブ」本体は別のウェブサイトです。このサイトからはリンクで案内します（URL は `assets/js/common.js` の `archiveUrl`）。

## ファイル構成

```
index.html        トップページ（冒頭の帯・三つの入口・お知らせ・行事・普賢岳アーカイブ紹介・主なページ・資料提供の呼びかけ）
about.html        委員会について（概要・挨拶・名簿・規程・沿革）※HTMLを直接編集
news.html         お知らせ一覧／詳細（news.html?id=xxx）
archive.html      普賢岳アーカイブについて（紹介ページ・外部サイトへのリンク）※HTMLを直接編集
events.html       行事・イベント
materials.html    資料提供のお願い（募集する資料・提供のかたち・流れ・FAQ・相談メモ）※HTMLを直接編集
contact.html      お問い合わせ（チケットを発行して専用チャットへ。contact.html?category=資料提供 で種別を選択済みに）
ticket.html       お問い合わせの専用チャット（ticket.html#ID.トークン。AI オペレータ・担当者とやりとり）
join.html         入会案内（会員特典・会員種別・入会の流れ・FAQ）
apply.html        入会お申込みフォーム（4ステップ。apply.html?type=student で種別を選択済みにできる）
apply-done.html   お申込み完了ページ
verify.html       会員証のQRコードから開く確認ページ（有効／停止中などを表示）
functions/        Cloud Functions（申請時のメール送信。文面は mails.js）
apps-script/      メール送信用 Google Apps Script（Gmail アカウントに設置）
member-login.html 会員ログイン（パスワード再設定つき）
member.html       会員サイト（ダッシュボード・お知らせ・行事参加登録・資料室・会員証・プロフィール）
admin.html        管理画面（ダッシュボード・お知らせ・行事・会員の承認・会員向けコンテンツ・電子同意書）
sign.html         電子同意書の署名ページ（sign.html?f=同意書ID。外部の方がログインなしで署名）
consent-verify.html 署名の検証ページ（控えの署名IDとハッシュ値で、改ざんされていないか確認）
review.html       理事会の審査ページ（理事への承認依頼メールのリンクから開く。承認／非承認と理由を入力）
sitemap.html / privacy.html

assets/css/style.css         デザイン全体（先頭の :root で色を変更可能）
assets/js/common.js          ヘッダー・フッター・メニュー・目次（全ページ共通）
assets/css/materials.css     資料提供のお願い（materials.html）だけで使う部品
assets/js/firebase-config.js Firebase の接続設定
assets/js/db.js              Firestore の読み書き
assets/js/render.js          行事などの表示パーツ
assets/css/member.css        入会案内・会員サイトのデザイン（黒×金。先頭の :root で色を変更可能）
assets/js/member-api.js      会員機能のデータ処理（会員種別 MEMBER_TYPES もここ）
assets/js/member.js          会員サイトの画面（メニューは ROUTES）
assets/js/card.js            デジタル会員証（表・裏・QRコード）。デザインは member.css の「会員証」
assets/js/admin.js           管理画面の処理（デザインは assets/css/admin.css）
assets/js/rich-editor.js     高機能エディタ（Quill。画像は Firebase Storage へアップロード）
assets/js/rich-view.js       エディタで作った本文の表示（DOMPurify で安全な形にしてから表示）
assets/js/consent-core.js    電子同意書のハッシュ計算・手書きサイン入力欄・署名の保存
assets/js/doc-files.js       会員限定資料のファイル（Storage の member_docs/。会員のみ閲覧、管理者のみアップロード）
functions/consent.js         署名の封印（HMAC-SHA256・ハッシュチェーン）と検証
functions/tickets.js         お問い合わせチケット（専用チャット・AI オペレータ・担当者の返信・メール通知）
functions/ai-operator.js     以前のフォーム（contacts）に届いたお問い合わせの AI 1 次対応
functions/ai-knowledge.js    AI オペレータが回答に使う知識（サイトの内容が変わったら更新）
functions/pii.js             個人情報のマスク（AI に渡す前に必ず通す）
functions/polls.js           投票・アンケート（総会の議決権行使。票のハッシュ・封印・集計の確定）
functions/events.js          行事のワンクリック参加登録（定員・締切の確認、確認メール）
functions/notify.js          会員へのお知らせメール（投稿時の「会員にメールで知らせる」）
functions/review.js          理事会による入会審査（承認依頼メール・回答の受付・全員承認／1人でも非承認で自動確定）
functions/audit.js           管理者の操作ログ（admin_logs）の記録と、管理者への正会員の自動付与
storage.rules                Firebase Storage セキュリティルール（画像は管理者のみアップロード可）
LOGO.png                     ロゴ（ヘッダー・ファビコン・紹介ブロックで使用）
assets/js/sample-data.js     Firebase 未設定時のサンプルデータ
firestore.rules              Firestore セキュリティルール
firebase.json                Firebase Hosting 設定
```

## よくある変更

| やりたいこと | 編集する場所 |
|---|---|
| メニュー項目・フッターのメール／リンク | `assets/js/common.js` の `SITE`・`NAV`・`FOOT_LINKS` |
| 普賢岳アーカイブ（別サイト）のURL | `assets/js/common.js` の `SITE.archiveUrl`（全ページのリンクに反映） |
| ロゴ | `LOGO.png` を同じ名前で差し替え |
| サイトの色 | `assets/css/style.css` 先頭の `:root` |
| トップの冒頭の帯の文言 | `index.html` の `<section class="hero">` 内 |
| 長いページの左の目次 | `<div class="content" data-toc>` を付けると、`h2` から自動で作られます |
| 委員名簿・規程などの文章 | `about.html` を直接編集 |
| お知らせ・行事の追加 | `admin.html`（管理画面）から。Firebase コンソールで直接追加することもできます |
| 管理画面の入力項目を増やす | `admin.html` の `SCHEMA` |
| お知らせのタブ | `index.html`・`news.html` の `news-tabs` に HTML で書いてあります（名前を書き換える／`<button>` をコピーして追加） |
| お知らせの区分（ラベルの色・管理画面の選択肢） | `assets/js/db.js` の `NEWS_CATEGORIES`（タブを増やしたらここにも同じ key を追加） |
| 会員種別（入会金・年会費は無料） | `join.html` の「会員種別」、`assets/js/member-api.js` の `MEMBER_TYPES`、`firestore.rules` の type 一覧 |
| 会員サイトのメニュー | `assets/js/member.js` の `ROUTES` |

新しいページを作るときは `privacy.html` をコピーして、`<main>` の中身を書き換えるのが簡単です。

## Firebase の初期設定（最初に1回だけ）

1. **Firestore Database** を作成する（Firebase コンソール > 構築 > Firestore Database）。※ 2026-10-04 に東京リージョン（asia-northeast1）で作成済み
2. **Authentication** で「メール / パスワード」を有効にし、ユーザー > 「ユーザーを追加」で管理者アカウントを作成する。
3. 作成したユーザーの **UID** をコピーし、Firestore に `admins` コレクションを作成して、**ドキュメントID = UID** のドキュメントを追加する（フィールドは `name: "管理者名"` など何でも可）。
4. セキュリティルールを反映する。Firebase コンソールの Firestore > ルール に `firestore.rules` の中身を貼り付けて公開するか、CLI で `firebase deploy --only firestore:rules`。 ※ 作成済み。`firestore.rules` を変更したときだけ再実行してください

> `admins` に登録されていないアカウントでは、ログインしても書き込めません（apiKey は公開されるため、この仕組みで守っています）。

## 管理者・オーナー

- **オーナー**：yuya.ikr@gmail.com（`admins` の role が `owner`）。管理画面の「管理者（オーナー専用）」タブで、管理者の **招待** と **解除** ができます。オーナーは解除できません。
- **管理者の追加方法**：オーナーがメールアドレスとお名前を入力して「招待する」→ 招待された方に管理画面のURLを伝える → その方が招待されたメールアドレスで登録・ログイン（Google ログインなら即完了、メールとパスワードの場合は確認メールのリンクを開く）→ 自動で管理者になります。
- 管理者を増やせるのはオーナーだけです（セキュリティルールで制限）。
- **管理者は正会員**：管理者になると、同じアカウントで正会員の登録が自動で付与されます（会員番号も自動）。管理者と会員で同じメールアドレスを二重に登録できないためです。すでに有効な会員ならそのまま、入会申込の審査中なら正会員として承認されます。以前からの管理者も、次に管理画面へログインしたときに付与されます。付与しても自動ではメールを送りません。オーナーが「管理者」画面の「正会員のお知らせを送る」を押すと、その方に会員番号と会員サイトの案内が届きます。まだログインしていない管理者も、押すとその場で正会員を付与して送ります。「未送信の◯人にまとめて送る」で一度に送ることもできます（文面は `functions/mails.js` の `adminMemberGranted`）。
- **操作ログ（オーナー専用）**：管理画面の「操作ログ」で、管理者ごと・期間・種類（ログイン／作成／更新／削除／操作／自動処理）・対象で絞り込んで確認できます。行を押すと、変更前と変更後の値、IP アドレス、ブラウザ、関数の送信内容・成功／失敗などの詳細を表示します。CSV でも書き出せます。「管理者」画面の「ログを見る」から、その人の記録だけを開けます。記録は Cloud Functions（`functions/audit.js`）がサーバーで行い、だれも変更・削除できません。記録する関数は `ADMIN_CALLS`、表示名は `admin.js` の `LOG_TYPE` / `LOG_COLLECTION` / `LOG_FIELD` で変更できます。

## Google ログイン

会員ログイン・管理画面・入会申込で「Googleでログイン」が使えます。**Firebase コンソール > Authentication > ログイン方法 で「Google」を有効にしてください。** 独自ドメインで公開する場合は、Authentication > 設定 > 承認済みドメイン にそのドメインを追加してください。

## メール送信（Google Apps Script 経由）

入会申込・審査結果・お問い合わせ・管理者招待のときに、Cloud Functions（`functions/`）が Google Apps Script（`apps-script/Code.gs`）に依頼してメールを送ります。メールは **Apps Script を設置した Gmail アカウント**（fugen.archive.support@gmail.com）から送信されます（無料アカウントは 1 日約 100 通まで）。委員会への通知先も同じアドレスです（委員会の代表メールアドレスは fugen.archive.info@gmail.com で、フッターと「委員会について」に表示します）。

| 送るメール | 宛先 |
|---|---|
| 入会申込の通知／受付確認 | 委員会／申込者 |
| 承認・否認の結果 | 申込者 |
| お問い合わせの通知／自動返信 | 委員会（返信すると送信者に届く）／送信者 |
| 管理者招待 | 招待された人 |

- 文面・委員会の通知先は `functions/mails.js` の `CONFIG` と各関数で編集します。
- 委員会への通知（入会申込・お問い合わせ・各種申請・チケット・投票の自動締切）は、`CONFIG.notifyTo` に加えて **管理者全員**（`admins` の `email`）にも同時に届きます。管理者を招待・解除すると宛先も自動で変わります。
- **設置手順**
  1. 送信に使う Gmail アカウント（fugen.archive.support@gmail.com）で https://script.google.com →「新しいプロジェクト」に `apps-script/Code.gs` を貼り付けて保存
  2. 関数 `setup` を実行（権限を許可）→ 実行ログの TOKEN を控える
  3. 「デプロイ」→「新しいデプロイ」→ 種類「ウェブアプリ」、実行ユーザー「自分」、アクセス「全員」→ URL を控える
  4. プロジェクトのフォルダで次を実行し、それぞれ貼り付ける
     ```
     firebase functions:secrets:set MAIL_WEBAPP_URL --project fugen-archive-official
     firebase functions:secrets:set MAIL_TOKEN --project fugen-archive-official
     ```
  5. `firebase deploy --only functions`
- Apps Script のコードを変更したときは「デプロイを管理」→ 編集 → バージョン「新バージョン」で更新します（URL は変わりません）。

## 会員番号と会員証のQRコード

- **会員番号**：承認すると自動で付きます（例：FA-2026-0001）。審査中の会員にはまだ付きません。管理画面で付け忘れても、有効な会員に番号が無ければサーバー（Cloud Functions）が自動で付けます。連番は `counters/memberNo` で管理し、重複しません。形式は `admin.html` と `functions/index.js` の `MEMBER_NO`。
- **QRコード**：会員証の表面に印字。読み取ると `verify.html` で「有効な会員です」などを表示します。QRコードには会員ごとの推測できない番号（cardToken）が入り、確認ページには会員証に書かれている情報（会員番号・氏名・種別・入会日）だけが表示されます。

## Firestore のデータ形式

| コレクション | フィールド |
|---|---|
| `news` | `title`, `date`（"2026-10-01" 形式の文字列）, `category`（`topics` / `kaikoku` / `event` / `archive` / `recruit` / `report`）, `important`（true/false）, `body`, `url` |
| `events` | `title`, `date`（"YYYY-MM-DD"）, `place`, `description`, `url` |
| `contacts` | `subject`, `name`, `email`, `message`, `createdAt`（自動） |
| `members` | ドキュメントID = 会員の UID。`name`, `kana`, `email`, `type`（regular=正会員 / student=学生会員。associate=準会員は新規受付終了）, `status`（pending/active/suspended/rejected）, `memberNo`, `approvedAt`, `approvedBy`（承認した管理者の UID）, `validUntil`（任意）。正会員は本人確認の `birthDate`, `phone`, `joinReason`, `referrer`, `pledge` など |
| `member_news` | `title`, `date`, `body`, `important` |
| `member_docs` | `title`, `date`, `category`, `description`、ファイルなら `filePath`, `fileName`, `fileSize`, `fileType`（Storage の member_docs/）、外部リンクなら `url` |
| `rsvps` | 行事の参加登録。ID = 行事ID_会員UID |
| `admins` | 管理者。ID = UID。`role`（owner/admin）, `email`, `name`, `invitedBy`, `createdAt`, `lastLoginAt`（最終ログイン） |
| `admin_invites` | 管理者への招待。ID = 小文字のメールアドレス |
| `admin_logs` | 管理者の操作ログ。`type`（login/create/update/delete/call/system）, `uid`, `email`, `name`, `at`, 対象の `col`・`docId`, 変更内容の `changes`（`key`・`before`・`after`）, `ip`, `ua` など。閲覧はオーナーのみ、書き込みは Cloud Functions のみ |
| `student_ids` | 学生証（表面）の画像。ID = UID。承認・否認・削除で自動削除 |
| `consent_forms` | 電子同意書。`title`, `bodyHtml`, `version`, `status`（draft/published/closed）, `audience`（members/public/both）, `purpose`（general/membership）, `extraFields`, `contentHash`（公開時の SHA-256） |
| `consent_signatures` | 署名の記録（変更不可）。`formId`, `formHash`, `name`, `email`, `signatureImage`, `signatureHash`, `recordHash`、サーバーが付ける `seq`, `prevSeal`, `seal` |
| `consent_chain/head` | 封印の連鎖の先頭（サーバーのみ） |
| `tickets` | お問い合わせチケット（管理者のみ閲覧・書き込みはサーバーのみ）。`messages` にやりとり、`private/state` にトークン・個人情報の対応表・AI の履歴 |
| `board_groups` | 理事会のグループ。`name`, `description`, `members`（`name`, `email` の一覧） |
| `settings/review` | 入会審査を担当する理事会（`groupId`）。空なら従来どおり管理者が承認 |
| `reviews` | 入会審査の記録。ID = 会員の UID。理事ごとの判断・理由・日時（管理者のみ閲覧、申込者には非公開） |

お知らせ・会員向けお知らせの本文は `bodyHtml`（装飾つき）と `body`（プレーンテキスト）の両方を保存します。画像は Firebase Storage の `content/` に保存されます。

## 会員機能の流れ

1. 入会希望者が `join.html` から申込 → アカウントが作成され、`members` に「審査中」で登録されます。
2. **委員会承認制**です。管理画面の「会員」タブで **承認** を押すと、会員番号（FA-年-連番）・承認日・承認者が記録されます。**否認** も選べます。会員の状態はこれらのボタンでのみ変更でき、本人が自分を承認することはセキュリティルール上できません。入会金・年会費はなく、会員資格に期限はありません（必要なら会員ごとに有効期限を設定可能）。
3. 承認された会員は `member.html` で会員サイトを利用できます（審査中の間は進行状況が表示されます）。
4. 会員向けのお知らせ・資料は管理画面の「会員向けお知らせ」「会員限定資料」タブから登録します。資料ファイルは Google ドライブなどに置き、その URL を登録してください。
5. 行事の参加登録者は、管理画面の「行事」タブに人数と氏名が表示されます。

会員サイトの操作：`Ctrl + K`（Mac は `⌘ + K`）で検索・ページ移動、`1`〜`6` キーでページ切替、`/` キーで検索欄へ移動できます。

## お問い合わせ（チケット＋ AI オペレータ）

1. お問い合わせページで送信すると **チケット**（例：T-2026-0001）が発行され、専用チャット（`ticket.html`）が開きます
2. **AI オペレータ**（Claude）が 1 次対応します。パスワード再設定メールの送信・行事やお知らせの案内などはその場で行います
3. 担当者が必要なとき（AI の判断、またはお客様が「担当者に相談する」）は **担当者へ引き継ぎ**、管理画面の「お問い合わせ」から同じチャットに返信します
4. **メール**：AI・担当者の返信ごとにお客様へ（チャットのリンク付き）。引き継ぎ時と、担当者の対応中にお客様が送信したときは委員会へ
5. **個人情報**：お名前・メール・電話・住所・会員番号などは `[氏名1]` のような記号に置き換えてから AI に渡します（`functions/pii.js`）。記号と元の値の対応・AI の会話履歴・チャットのリンクのトークンは `tickets/{id}/private`（だれも読めない）にだけ保存します

- 必要な設定：Secret Manager の `ANTHROPIC_API_KEY`（`firebase functions:secrets:set ANTHROPIC_API_KEY`）。未設定のときは、すべて担当者の対応になります
- AI が回答に使う内容は `functions/ai-knowledge.js`、モデルや上限の設定は `functions/tickets.js` の `TICKET`

## 理事会による入会審査

入会は **理事会の全員が承認** した場合のみ認められます。

1. 管理画面の「理事会」で理事会のグループ（理事は管理者の中から選択）を作り、「審査を担当する理事会」に選びます
2. 入会申込があると、その理事会の全員に **承認依頼メール** が届きます（理事ごとの専用リンク。リンクの秘密の番号はハッシュ値だけを保存）
3. 理事はリンク先（`review.html`）で申込内容を確認し、**承認／非承認** と **理由（必須）** を入力します。回答は 1 回のみです
4. **全員が承認** → 自動で入会承認（会員番号を付与）→ 申込者へ承認メール
   **1 人でも非承認** → その時点で自動で否認 → 申込者へ否認メール
   どちらの場合も、理事会の全員へ結果（各理事の判断と理由）がメールで共有されます
5. 理由は `reviews` に理事会の記録として保存され、**申込者には表示されません**。管理画面の会員一覧の「審査状況」で確認できます

- 未回答の理事には、管理画面から依頼メールを再送できます（新しいリンクが発行され、古いリンクは無効になります）
- 管理者が管理画面で承認・否認を押した場合は、その判断で確定し、理事会の審査は終了します
- 審査を担当する理事会を選んでいない場合は、従来どおり管理者が承認します

## 投票・アンケート（総会の議決権行使）

管理画面の「投票・アンケート」で作成し、**公開** すると会員サイトの「投票・アンケート」で回答を受け付けます。

- **種類**：総会の議決（賛成・反対・棄権）／アンケート（単一選択・複数選択・自由記述）。対象の会員種別・受付期間・記名か無記名か・結果を会員に公開するかを設定
- **1 人 1 回**。対象・期間・回答の形式はサーバー（`functions/polls.js`）で確認
- **改ざん防止**：公開時に内容を SHA-256 で固定（`contentHash`）／1 票ごとに控え（`receipt`＝SHA-256）とサーバーの封印（HMAC-SHA256、前の票とつなぐハッシュチェーン）／確定時に結果と全票の控えの一覧をハッシュ化して封印（`resultsHash`）
- 投票者には控え（受付番号・受付ハッシュ）を画面とメールで渡し、**自分の票が集計に含まれているか** を会員サイトで確認できる
- **無記名投票**：だれが投票したか（`voters`）と何に投票したか（`ballots`）を別々に保存し、結びつけない。管理者にも個人の投票内容はわからない
- 流れ：下書き → 公開（受付開始。対象の会員へ案内メール）→ 受付終了 → 集計を確定（変更不可）。締切を過ぎると 5 分以内に自動で受付終了になり、委員会へメールが届くので、管理画面で「集計を確定」する
- 封印の秘密鍵は電子同意書と同じ `CONSENT_SEAL_KEY`

## 電子同意書・電子署名

管理画面の「電子同意書」で同意書を作り、**公開** すると署名を受け付けます。

- **署名できる人**：会員（会員サイトの「同意書」）、外部の方（`sign.html?f=同意書ID` のURL・QRコード）、入会申込者（目的を「入会時の規約同意」にした同意書を公開すると、入会申込の最後に署名欄が出ます）
- **改ざん防止**
  1. 公開時に、同意書の本文を SHA-256 でハッシュ化（`contentHash`）。公開後は本文を変更できません（変更したいときは「新しい版を作る」）
  2. 署名時に、手書きサインの画像と、氏名・メール・日時・文書のハッシュをまとめて SHA-256 でハッシュ化（`recordHash`）。署名の記録はあとから変更できません
  3. サーバー（Cloud Functions）が秘密鍵で HMAC-SHA256 の封印（`seal`）を付け、1 つ前の署名の封印とつなげます（ハッシュチェーン）。記録の書き換え・削除は検証で見つかります
- 署名者には控えのメール（署名ID・ハッシュ値・確認ページのURL）が届きます。`consent-verify.html` でだれでも有効性を確認できます
- 管理画面では、署名ごとの検証・全署名のチェーン検証・署名証明書の印刷・CSV 出力ができます
- 封印の秘密鍵は Secret Manager の `CONSENT_SEAL_KEY` です。**変更・削除すると過去の封印を検証できなくなる** ので触らないでください

## 表示確認（ローカル）

JavaScript モジュールを使っているため、HTML ファイルをダブルクリックで開くとデータが読み込まれません。次のいずれかでローカルサーバーを起動してください。

- VS Code の拡張機能「Live Server」で `index.html` を開く
- `npx serve .` を実行し、表示された URL を開く
- Firebase CLI: `firebase serve`

## 公開（Firebase Hosting）

```
npm install -g firebase-tools
firebase login
firebase use fugen-archive-official
firebase deploy
```

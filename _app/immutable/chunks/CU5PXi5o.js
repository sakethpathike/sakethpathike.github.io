import{C as e,D as t,G as n,K as r,T as i,W as a,ot as o,st as s}from"./ClwtgC-L.js";import"./CFKVnMbq.js";import"./CRXgZ7bN.js";import{t as c}from"./yhGzof74.js";import{a as l,c as u,l as d,o as f,s as p,u as ee}from"./DHALm5Go.js";var m={title:`Localization, Over-The-Air`,description:``,pubDatetime:`Oct 03, 2026 2:30 PM IST`,staticRes:`localization-ota`},{title:te,description:ne,pubDatetime:re,staticRes:ie}=m,ae=i(`<a href="https://github.com/LinkoraApp/Linkora" rel="nofollow">Linkora</a> has shipped three different OTA localization setups to skip app
releases for translation updates, without
relying on third-party SDKs. This post goes over the first two client-side implementations I replaced, and details the
third one that runs the app today.`,1),oe=i(`I’ve had some form of this since Linkora <a href="https://github.com/LinkoraApp/Linkora/releases/tag/release-v0.7.0" rel="nofollow">v0.7.0</a> ,
back in Aug 2024. Since I needed unique identifiers to represent a translation and its respective value, I had it like:`,1),se=i(`This <em>evolved</em> in Dec 2024 into something like:`,1),ce=i(`I had extensions based on the <code>Key</code> to use the key directly and get the localized string and use in the Compose code.`,1),le=i(`The placeholder tokens in those default values, like <code>$&#123;LinkoraPlaceHolder.First.value&#125;</code> , got replaced by the actual
values at runtime, which obviously isn’t flexible enough. Looking back, I have no idea why I wrapped it in <code>derivedStateOf</code> or used <code>runBlocking</code> to load
strings individually instead of just pulling all the rows at once.`,1),ue=i(`Those are easy fixes, but the underlying design gets messy. It got to a point where I got rid of it and moved to
something simpler, where adding a key/value pair to <code>default.json</code> is the only manual step and everything else falls into place.`,1),de=i(`Fast forward
to <a href="https://github.com/LinkoraApp/Linkora/commit/8d95c93f938f85d117101897ec68bf50a1778c3f" rel="nofollow">September 12 2026 at around 1 AM</a> ,
I got rid of <code>the bad</code> and switched to an entirely new implementation which is what this section will focus on.`,1),fe=i(`I need a single source of truth for both the <a href="https://github.com/LinkoraApp/localization-server" rel="nofollow">localization-server</a> and the app, and I don’t want to maintain any type of
dataclass or anything manually. Previously I manually maintained <code>default.json</code> based on the enums. Now <code>default.json</code> is the single source of truth:`,1),pe=i(`The <code>key</code> is the same as the enum entry name. The dynamic values are similar to Android string resource placeholders,
which I will get into later.`,1),me=i(`Now based on this json file, I have a Gradle task that generates the <code>LocalizedStrings</code> class and the enum <code>LocalizationKey</code> :`,1),he=i(`Variable names and values are literal copy-paste from <code>default.json</code> . Whenever I load strings for a new language, I just
create a new instance from that language’s values, and the UI reflects it.`,1),ge=i(`You can access the strings from composable code or regular Kotlin code. For regular Kotlin code, pass the instance
directly. For Compose, I used <code>CompositionLocal</code> to pass the instance down the Compose tree so it can be
accessed across composables.`,1),_e=i(`Which gets <em>provided</em> in:`,1),ve=i(`Since <code>localizedStrings</code> is now passed down the Compose tree, it can be used as:`,1),ye=i(`<code>localizedStrings.AppLanguage</code> happens to be just static information, but I have a lot of cases where I need dynamic
values. Previously I replaced reserved placeholder strings of the app with dynamic values. That worked, but it gets
painful to
maintain since the list of reserved placeholder strings has to be maintained manually.`,1),be=i(`With <code>The Good</code> , I got rid of those reserved placeholder strings and went with a similar approach to how Android manages
them in string resources. For this, I have <code>&gt;&#123;N&#125;</code> where <code>N</code> can be <code>0</code> or any other positive number which the app will replace with dynamic values during runtime.`,1),xe=i(`Read the chars until <!> is hit, then read the number in it/until <!> is found`,1),Se=i(`If <!> isn’t found, it isn’t valid syntax and the text should be used as literal chars and not the syntax.`,1),Ce=i(`Look up the argument at that index. For example, for <!> if the arguments
are <!>, the final text will
be <!>`,1),we=i(`The position doesn’t matter since it just replaces things based on the provided <!>`,1),Te=i(`The implementation consumes every region it scans. When a closing bracket is found, the index jumps past it, even if the
tag is invalid. If no closing bracket remains, the rest of the string is appended and the loop terminates. Because the
scanned regions never overlap, the total lookup work is bounded by <code>O(N)</code> . Appending to the output costs <code>O(S)</code> , where <code>S</code> is
the final output length. So the overall time complexity is <code>O(N + S)</code> , and the retained output uses <code>O(S)</code> space.`,1),Ee=i(`The <code>substring</code> calls add temporary allocations, but their total scanned content is still bounded by <code>O(N)</code> .`,1),De=i(`For comparison, a <em>simpler</em> but <em>less</em> efficient approach would be:`,1),Oe=i(`Why <code>&gt;&#123;N&#125;</code>`,1),ke=i(`There is no combination of characters in normal text that means anything meaningful when starting with <code>&gt;&#123;</code> . i.e.,
the syntax is dumber than the regular <code>&#123;N&#125;</code> so I just went with that.`,1),Ae=i(`Since the strings are provided through <code>CompositionLocal</code> ,
previews can provide the default instance or a custom instance. <!> <!>`,1),je=i(`That sums up the app side of things, now yet another core part of this process is
the <a href="https://github.com/LinkoraApp/localization-server" rel="nofollow">localization-server</a> .`,1),Me=i(`The localization-server reads <code>default.json</code> from the app repository and uses it to populate the translation editor. The
keys come from the JSON file, and contributors provide the translations. Since dynamic strings exist, contributors also
have to follow the <code>&gt;&#123;N&#125;</code> syntax.`,1),Ne=i(`There is a GUI for contributors that shows the default English string, its respective key, and the dynamic placeholders.
Translations are then submitted to the <a href="https://github.com/LinkoraApp/localization-server" rel="nofollow">localization-server</a> repository. I’m thinking of changing this flow completely and integrating the GitHub API directly to push a PR, but for
now this is practical enough.`,1),Pe=i(`Translations are saved as raw JSON files on the server, and the server responds with them based on app requests.
For
example, when a language pack for Spanish is downloaded, all the keys and their values are saved into the <code>localized_strings</code> table
in the app. If the user picks a language to load from the downloaded strings, the app collects those rows from the table
and passes them as <code>Map&lt;String, String&gt;</code> to <code>LocalizedStrings</code> . That instance is then emitted by the localized strings
flow and provided to the Compose tree, as mentioned earlier.`,1),Fe=i(`Translations are pulled from the local tables on app launch or when updating the language within the app, so the keys
and values of the strings exist within the local database and are pulled only when necessary, instead of calling it
every time. Once I get all the strings from the table, I create an instance of <code>LocalizedStrings</code> and use it everywhere
via <code>CompositionLocal</code> or regular Kotlin calls. So strings aren’t loaded from remote calls, but are completely local
once
those key/value pairs exist in the database.`,1),Ie=i(`New keys added to <code>default.json</code> will show the English default value until a contributor submits a translation for that
language.`,1),Le=i(`So every time there is a new string in the app, I only have to add it to <code>default.json</code> and the rest falls into
place.`,1),Re=i(`Now if you zoom out and see how all these work together, it would be like this: <!>`,1),ze=i(`<code>The Good</code> design works great without depending on third party SDKs/services while keeping things very simple. I’ll be
using this design for my OSS projects going forward.`,1),Be=i(`<!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <ol><!></ol> <ul><!></ul> <ol start="2"><!></ol> <ul><!></ul> <ol start="3"><!></ol> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <p><!></p> <!> <!> <!> <!> <!> <!> <!> <!>`,1);function h(i){var m=Be(),te=n(m);l(te,{children:(t,n)=>{var r=ae();o(),e(t,r)},$$slots:{default:!0}});var ne=r(te,2);d(ne,{level:1,children:(n,r)=>{o(),e(n,t(`The Ugly`))},$$slots:{default:!0}});var re=r(ne,2);l(re,{children:(t,n)=>{o();var r=oe();o(2),e(t,r)},$$slots:{default:!0}});var ie=r(re,2);c(ie,{text:`object LocalizedStrings : ViewModel() {
    ...
    private val _general = mutableStateOf("")
    val general = _general
    ...
    fun loadStrings(context: Context) {
        ...
        if (SettingsPreference.useLanguageStringsBasedOnFetchedValuesFromServer.value) {
            _showAssociatedImageInLinkMenu.value =
                (translationsRepo.getLocalizedStringValueFor(
                    "show_associated_image_in_link_menu",
                    SettingsPreference.preferredAppLanguageCode.value
                ).let {
                    it.ifNullOrBlank {
                        context.getString(R.string.show_associated_image_in_link_menu)
                    }
                })
        } else {
            _showAssociatedImageInLinkMenu.value =
                context.getString(R.string.show_associated_image_in_link_menu)
        }
        ...
    }
}`});var h=r(ie,2);l(h,{children:(n,r)=>{o(),e(n,t(`Now, as you can tell… it only gets worse with every line.`))},$$slots:{default:!0}});var g=r(h,2);d(g,{level:1,children:(n,r)=>{o(),e(n,t(`The Bad`))},$$slots:{default:!0}});var _=r(g,2);l(_,{children:(t,n)=>{o();var r=se();o(2),e(t,r)},$$slots:{default:!0}});var v=r(_,2);c(v,{text:`object Localization {
    private val localizedStrings = mutableStateMapOf<String, String>()

    fun loadLocalizedStrings(
        languageCode: String,
        forceLoadDefaultValues: Boolean = false
    ) = runBlocking {
        ...
        Key.entries.forEach { key ->
            localizedStrings[key.name] =
                if (languageCode == DEFAULT_APP_LANGUAGE_CODE || forceLoadDefaultValues) {
                    key.defaultValue
                } else {
                    getLocalizedStringValueFor(key.name, languageCode) ?: key.defaultValue
                }
        }
        ...
    }

    @Composable
    fun rememberLocalizedString(key: Key): String {
        return remember {
            derivedStateOf {
                localizedStrings[key.name] ?: key.defaultValue
            }
        }.value
    }

    enum class Key(val defaultValue: String) {
        Settings(defaultValue = "Settings"),
        ...
        StartingImportingProcess(
        defaultValue = "Starting data import from JSON file: \${LinkoraPlaceHolder.First.value }"
        )
        ...
    }
}`});var y=r(v,2);l(y,{children:(t,n)=>{o();var r=ce();o(2),e(t,r)},$$slots:{default:!0}});var b=r(y,2);l(b,{children:(t,n)=>{o();var r=le();o(6),e(t,r)},$$slots:{default:!0}});var x=r(b,2);l(x,{children:(t,n)=>{o();var r=ue();o(2),e(t,r)},$$slots:{default:!0}});var S=r(x,2);d(S,{level:1,children:(n,r)=>{o(),e(n,t(`The Good`))},$$slots:{default:!0}});var C=r(S,2);l(C,{children:(t,n)=>{o();var r=de();o(4),e(t,r)},$$slots:{default:!0}});var w=r(C,2);d(w,{level:2,children:(n,r)=>{o(),e(n,t(`Single Source of Truth`))},$$slots:{default:!0}});var T=r(w,2);l(T,{children:(t,n)=>{o();var r=fe();o(6),e(t,r)},$$slots:{default:!0}});var E=r(T,2);c(E,{text:`[
  {
    "key": "Copy",
    "defaultValue": "Copy"
  },
  {
    "key": "AppLanguage",
    "defaultValue": "App Language"
  },
  ...
  {
    "key": "FileTypeNotSupportedOnDesktopImport",
    "defaultValue": ">{0} files are not supported for importing, pick valid >{1} file."
  },
  ...`});var D=r(E,2);l(D,{children:(t,n)=>{o();var r=pe();o(2),e(t,r)},$$slots:{default:!0}});var O=r(D,2);d(O,{level:2,children:(n,r)=>{o(),e(n,t(`Build-Time Code Generation`))},$$slots:{default:!0}});var k=r(O,2);l(k,{children:(t,n)=>{o();var r=me();o(4),e(t,r)},$$slots:{default:!0}});var A=r(k,2);c(A,{text:`val localizationItems =
    (JsonSlurper().parse(localizationJsonFile.asFile) as List<*>)
        .map {
            (it as Map<*, *>).run {
                LocalizationItem(
                    key = get("key").toString(),
                    defaultValue = get("defaultValue").toString(),
                )
            }
        }

val localizationGeneration =
    tasks.register("localizationGeneration") {
        doLast {
            ...
            val generatedKeysFile = File(localizationBuildDir.get().asFile, "LocalizationKey.kt")
            val generatedStringsFile = File(localizationBuildDir.get().asFile, "LocalizedStrings.kt")

            val enumBuilder = StringBuilder()
            val classBuilder = StringBuilder()

            enumBuilder.append("enum class LocalizationKey {")
            classBuilder.append(
                """
                class LocalizedStrings(values: Map<String, String>) {

                    companion object {
                        val Default = LocalizedStrings(mapOf())
                    }
                """.trimIndent(),
            )

            localizationItems.forEach { (enumName, defaultValue) ->
                enumBuilder.append("\\n\\t$enumName,")
                val escapedDefaultValue = defaultValue.replace("\\n", "\\\\n").replace("\\"", "\\\\\\"")
                classBuilder.append(
                    "\\n\\n\\tval $enumName = values[\\"$enumName\\"].takeUnless { it.isNullOrBlank() } ?: \\"$escapedDefaultValue\\"",
                )
            }

            enumBuilder.append("\\n}")
            generatedKeysFile.writeText(enumBuilder.toString())

            classBuilder.append("\\n}")
            generatedStringsFile.writeText(classBuilder.toString())
        }
    }`});var j=r(A,2);l(j,{children:(n,r)=>{o(),e(n,t(`This task is wired to run before Kotlin compilation, so the generated files are always up to date when the project
builds.`))},$$slots:{default:!0}});var M=r(j,2);l(M,{children:(n,r)=>{o(),e(n,t(`If a downloaded language pack is missing a key or if the value itself is blank, the generated default value is used
automatically.`))},$$slots:{default:!0}});var N=r(M,2);d(N,{level:2,children:(n,r)=>{o(),e(n,t(`Duplicate Verification`))},$$slots:{default:!0}});var Ve=r(N,2);l(Ve,{children:(n,r)=>{o(),e(n,t(`Now to avoid duplicate keys or values, I have another Gradle task:`))},$$slots:{default:!0}});var P=r(Ve,2);c(P,{text:`val localizationVerification = tasks.register("localizationVerification") {
    doLast {
        val tempSet = mutableSetOf<String>()
        localizationItems.forEach { (enumKey, defaultValue) ->
            if (!tempSet.add(enumKey)) {
                error("Duplicate localization key: \\"$enumKey\\". Localization keys must be unique.")
            }
            if (enumKey != defaultValue && !tempSet.add(defaultValue)) {
                error(
                    "Duplicate localization default value: \\"$defaultValue\\" for key \\"$enumKey\\". " +
                            "Default values must be unique. Reuse the existing key that already contains this text.",
                )
            }
        }
    }
}`});var F=r(P,2);d(F,{level:2,children:(n,r)=>{o(),e(n,t(`Generated Output`))},$$slots:{default:!0}});var I=r(F,2);l(I,{children:(n,r)=>{o(),e(n,t(`This generates two files in the build folder, which look like this:`))},$$slots:{default:!0}});var L=r(I,2);c(L,{text:`class LocalizedStrings(values: Map<String, String>) {
    companion object {
        val Default = LocalizedStrings(mapOf())
    }

    val Copy = values["Copy"].takeUnless { it.isNullOrBlank() } ?: "Copy"

    val AppLanguage = values["AppLanguage"].takeUnless { it.isNullOrBlank() } ?: "App Language"

    val CreateANewFolderIn =
        values["CreateANewFolderIn"].takeUnless { it.isNullOrBlank() } ?: "Create A New Folder In >{0}"
    ...`,filename:`LocalizedStrings.kt`});var R=r(L,2);c(R,{text:`enum class LocalizationKey {
    Copy,
    Open,
    AttachTags,
    CreateANewTag,
    AppLanguage,
    ...`,filename:`LocalizationKey.kt`});var z=r(R,2);l(z,{children:(t,n)=>{o();var r=he();o(2),e(t,r)},$$slots:{default:!0}});var B=r(z,2);d(B,{level:2,children:(n,r)=>{o(),e(n,t(`CompositionLocal`))},$$slots:{default:!0}});var V=r(B,2);l(V,{children:(t,n)=>{o();var r=ge();o(2),e(t,r)},$$slots:{default:!0}});var H=r(V,2);c(H,{text:`val LocalizedStrings =
    compositionLocalOf<LocalizedStrings> {
        error("LocalizedStrings isn't provided")
    }`,filename:`CompositionLocals.kt`});var U=r(H,2);l(U,{children:(t,n)=>{o();var r=_e();o(2),e(t,r)},$$slots:{default:!0}});var W=r(U,2);c(W,{text:`val localizedStrings by mainVM.localizedStrings.collectAsStateWithLifecycle()
...
CompositionLocalProvider(
    LocalizedStrings provides localizedStrings
) {
    ...
    AppLang()
}`,filename:`MainActivity.kt`});var G=r(W,2);l(G,{children:(t,n)=>{o();var r=ve();o(2),e(t,r)},$$slots:{default:!0}});var He=r(G,2);c(He,{text:`@Composable
fun AppLang() {
    val localizedStrings = LocalizedStrings.current
    Text(text = localizedStrings.AppLanguage)
}`,filename:`Composable.kt`});var Ue=r(He,2);d(Ue,{level:2,children:(n,r)=>{o(),e(n,t(`Dynamic Strings`))},$$slots:{default:!0}});var We=r(Ue,2);l(We,{children:(t,n)=>{var r=ye();o(),e(t,r)},$$slots:{default:!0}});var Ge=r(We,2);l(Ge,{children:(t,n)=>{o();var r=be();o(8),e(t,r)},$$slots:{default:!0}});var Ke=r(Ge,2);l(Ke,{children:(n,r)=>{o(),e(n,t(`Since placeholder positions can vary by language, numbering them lets translators reorder the placeholders without
breaking replacement.`))},$$slots:{default:!0}});var qe=r(Ke,2);l(qe,{children:(n,r)=>{o(),e(n,t(`The logic for this is straightforward:`))},$$slots:{default:!0}});var K=r(qe,2);f(a(K),{children:(t,i)=>{l(t,{children:(t,i)=>{o();var a=xe(),s=r(n(a));p(s,{text:`>{`}),p(r(s,2),{text:`}`}),o(),e(t,a)},$$slots:{default:!0}})},$$slots:{default:!0}}),s(K);var q=r(K,2);f(a(q),{children:(t,i)=>{l(t,{children:(t,i)=>{o();var a=Se();p(r(n(a)),{text:`}`}),o(),e(t,a)},$$slots:{default:!0}})},$$slots:{default:!0}}),s(q);var J=r(q,2);f(a(J),{children:(i,a)=>{l(i,{children:(i,a)=>{o();var s=Ce(),c=r(n(s));p(c,{text:`Never >{3} >{1} >{0} >{2}`});var l=r(c,2);p(l,{text:`["you", "give", "up", "gonna"]`}),ee(r(l,2),{href:`https://www.youtube.com/watch?v=dQw4w9WgXcQ`,children:(n,r)=>{o(),e(n,t(`Never gonna give you up`))},$$slots:{default:!0}}),e(i,s)},$$slots:{default:!0}})},$$slots:{default:!0}}),s(J);var Y=r(J,2);f(a(Y),{children:(t,i)=>{l(t,{children:(t,i)=>{o();var a=we();p(r(n(a)),{text:`N`}),e(t,a)},$$slots:{default:!0}})},$$slots:{default:!0}}),s(Y);var X=r(Y,2);f(a(X),{children:(n,r)=>{l(n,{children:(n,r)=>{o(),e(n,t(`Repeat from step 1 until reaching the end of the string.`))},$$slots:{default:!0}})},$$slots:{default:!0}}),s(X);var Je=r(X,2);l(Je,{children:(n,r)=>{o(),e(n,t(`In code it will look like:`))},$$slots:{default:!0}});var Ye=r(Je,2);c(Ye,{text:`fun String.replaceActual(vararg actuals: String): String {
    val finalStr = StringBuilder()
    var currIteration = 0
    while (currIteration < length) {
        if (currIteration + 1 < length && this[currIteration] == '>' && this[currIteration + 1] == '{') {
            val closeTagIndex = indexOf('}', startIndex = currIteration)
            if (closeTagIndex != -1) {
                val indexValue =
                    this.substring(startIndex = currIteration + 2, endIndex = closeTagIndex)
                        .toIntOrNull()

                if (indexValue != null && indexValue >= 0 && indexValue <= actuals.lastIndex) {
                    finalStr.append(actuals[indexValue])
                } else {
                    finalStr.append(
                        this,
                        currIteration,
                        closeTagIndex + 1
                    ) // '}' is also appended with the rest of the invalid value
                }
                currIteration = closeTagIndex + 1
            } else {
                // at this point we don't have the closing tag at all,
                // so append the rest of the string
                finalStr.append(this, currIteration, length)
                currIteration = length
            }
        } else {
            finalStr.append(this[currIteration])
            ++currIteration
        }
    }
    return finalStr.toString()
}`,filename:`Extensions.kt`});var Xe=r(Ye,2);l(Xe,{children:(t,n)=>{o();var r=Te();o(10),e(t,r)},$$slots:{default:!0}});var Ze=r(Xe,2);l(Ze,{children:(t,n)=>{o();var r=Ee();o(4),e(t,r)},$$slots:{default:!0}});var Qe=r(Ze,2);l(Qe,{children:(t,n)=>{o();var r=De();o(4),e(t,r)},$$slots:{default:!0}});var $e=r(Qe,2);c($e,{text:`fun String.replaceActual(vararg actuals: String): String {
    var result = this
    actuals.forEachIndexed { index, actual ->
        result = result.replace(">{$index}", actual)
    }
    return result
}`});var et=r($e,2);l(et,{children:(n,r)=>{o(),e(n,t(`This replacement is less efficient, isn’t single pass, and rescans the entire string on each iteration while creating a
new string object regardless of whether the placeholder actually exists, but it works.`))},$$slots:{default:!0}});var tt=r(et,2);l(tt,{children:(n,r)=>{o(),e(n,t(`Which can be used as:`))},$$slots:{default:!0}});var nt=r(tt,2);c(nt,{text:`localizedStrings.AddANewLinkIn
    .replaceActual(currentFolder.name)`});var rt=r(nt,2);d(rt,{level:3,children:(t,n)=>{o();var r=Oe();o(),e(t,r)},$$slots:{default:!0}});var Z=r(rt,2);l(Z,{children:(t,n)=>{o();var r=ke();o(4),e(t,r)},$$slots:{default:!0}});var it=r(Z,2);d(it,{level:2,children:(n,r)=>{o(),e(n,t(`Previews`))},$$slots:{default:!0}});var at=r(it,2);l(at,{children:(t,i)=>{o();var a=Ae(),s=r(n(a),3);u(s,{src:`/images/localization-ota/compose-preview-eng.png`}),u(r(s,2),{src:`/images/localization-ota/compose-preview-spa.png`,caption:`Usually you'd pass the strings in externally, like from a ViewModel; this is hardcoded just as an example.`}),e(t,a)},$$slots:{default:!0}});var ot=r(at,2);d(ot,{level:2,children:(n,r)=>{o(),e(n,t(`Localization Server`))},$$slots:{default:!0}});var st=r(ot,2);l(st,{children:(t,n)=>{o();var r=je();o(2),e(t,r)},$$slots:{default:!0}});var ct=r(st,2);l(ct,{children:(t,n)=>{o();var r=Me();o(4),e(t,r)},$$slots:{default:!0}});var lt=r(ct,2);d(lt,{level:2,children:(n,r)=>{o(),e(n,t(`Translation Editor`))},$$slots:{default:!0}});var ut=r(lt,2);l(ut,{children:(t,n)=>{o();var r=Ne();o(2),e(t,r)},$$slots:{default:!0}});var dt=r(ut,2);l(dt,{children:(n,r)=>{o(),e(n,t(`You can also add versioning/hashes so the client can check whether new translations exist. The server doesn’t support
that yet, but the design is flexible enough to add later.`))},$$slots:{default:!0}});var Q=r(dt,2);u(a(Q),{src:`/images/localization-ota/editor.png`}),s(Q);var ft=r(Q,2);d(ft,{level:2,children:(n,r)=>{o(),e(n,t(`Offline-First Strings`))},$$slots:{default:!0}});var pt=r(ft,2);l(pt,{children:(t,n)=>{o();var r=Pe();o(6),e(t,r)},$$slots:{default:!0}});var mt=r(pt,2);l(mt,{children:(t,n)=>{o();var r=Fe();o(4),e(t,r)},$$slots:{default:!0}});var ht=r(mt,2);l(ht,{children:(t,n)=>{o();var r=Ie();o(2),e(t,r)},$$slots:{default:!0}});var gt=r(ht,2);d(gt,{level:1,children:(n,r)=>{o(),e(n,t(`Zooming Out`))},$$slots:{default:!0}});var _t=r(gt,2);l(_t,{children:(t,n)=>{o();var r=Le();o(2),e(t,r)},$$slots:{default:!0}});var $=r(_t,2);l($,{children:(t,i)=>{o();var a=Re();u(r(n(a)),{src:`/images/localization-ota/arch.png`}),e(t,a)},$$slots:{default:!0}}),l(r($,2),{children:(t,n)=>{var r=ze();o(),e(t,r)},$$slots:{default:!0}}),e(i,m)}export{h as default,m as metadata};
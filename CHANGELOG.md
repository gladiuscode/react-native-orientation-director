# Changelog

# [3.2.0](https://github.com/gladiuscode/react-native-orientation-director/compare/v3.1.0...v3.2.0) (2026-12-12)


### Bug Fixes

* read the current display size from native in useDisplay ([#125](https://github.com/gladiuscode/react-native-orientation-director/issues/125)) ([8dbfc09](https://github.com/gladiuscode/react-native-orientation-director/commit/8dbfc09a764e7b8b5f6276ba0ff1f543d53a47f0))
* update useDisplay size on rotation ([#126](https://github.com/gladiuscode/react-native-orientation-director/issues/126)) ([ce83959](https://github.com/gladiuscode/react-native-orientation-director/commit/ce839590a467e729eb24ecc9d6d3e3bf8451296e))


### Features

* **ios:** add Swift Package Manager support ([#124](https://github.com/gladiuscode/react-native-orientation-director/issues/124)) ([be53538](https://github.com/gladiuscode/react-native-orientation-director/commit/be5353850b179c9b6fc32f83ab3466167f8952f5))

# [3.1.0](https://github.com/gladiuscode/react-native-orientation-director/compare/v3.0.2...v3.1.0) (2026-10-11)


### Bug Fixes

* **ci:** read tool versions from .mise.toml via mise-action ([#119](https://github.com/gladiuscode/react-native-orientation-director/issues/119)) ([fee072e](https://github.com/gladiuscode/react-native-orientation-director/commit/fee072e229811074f63c49e089461db8180aa7cb))
* **ios:** update orientations on fold / unfold (iPhone Duo) ([#116](https://github.com/gladiuscode/react-native-orientation-director/issues/116)) ([e8ada7e](https://github.com/gladiuscode/react-native-orientation-director/commit/e8ada7ec12824d176aae906efd855230c65e0e96))
* restore eslint and jest in root and plugin workspaces ([#117](https://github.com/gladiuscode/react-native-orientation-director/issues/117)) ([e17f5f0](https://github.com/gladiuscode/react-native-orientation-director/commit/e17f5f05f4146c844f9cd12508ac0e7f9ac5adad))


### Features

* add onDisplayChanged event (listenForDisplayChanges) ([#120](https://github.com/gladiuscode/react-native-orientation-director/issues/120)) ([3433f9f](https://github.com/gladiuscode/react-native-orientation-director/commit/3433f9f1e77cf25c2d79ac620bae4558d3130277))

## [3.0.2](https://github.com/gladiuscode/react-native-orientation-director/compare/v3.0.1...v3.0.2) (2026-04-02)


### Bug Fixes

* **android:** missing listener instance try catch ([#110](https://github.com/gladiuscode/react-native-orientation-director/issues/110)) ([678afad](https://github.com/gladiuscode/react-native-orientation-director/commit/678afade7467fbca3baafdde8fdf00510b3c012a))

## [3.0.1](https://github.com/gladiuscode/react-native-orientation-director/compare/v3.0.0...v3.0.1) (2026-04-02)


### Bug Fixes

* bug_report.yml ([#106](https://github.com/gladiuscode/react-native-orientation-director/issues/106)) ([8c800df](https://github.com/gladiuscode/react-native-orientation-director/commit/8c800dff418b45de0563025965b93f7a2e1f79b1))
* **iOS:** missing listeners enabled check ([#108](https://github.com/gladiuscode/react-native-orientation-director/issues/108)) ([2e38ae3](https://github.com/gladiuscode/react-native-orientation-director/commit/2e38ae34eee0b93afcaa4ac604f1bfb9a5cafabf))

# [3.0.0](https://github.com/gladiuscode/react-native-orientation-director/compare/v2.6.5...v3.0.0) (2026-03-22)


### Bug Fixes

* **plugin:** missing typescript dependency ([#104](https://github.com/gladiuscode/react-native-orientation-director/issues/104)) ([725c832](https://github.com/gladiuscode/react-native-orientation-director/commit/725c832b6d1738361326096acdf562684498733c))


### Features

* **android:** rewrite sensor logic to improve reliability ([#103](https://github.com/gladiuscode/react-native-orientation-director/issues/103)) ([ba58945](https://github.com/gladiuscode/react-native-orientation-director/commit/ba589455f73714f115df6ab9eb7d080ddcfcff77))
* drop old arch support ([#102](https://github.com/gladiuscode/react-native-orientation-director/issues/102)) ([32e6a84](https://github.com/gladiuscode/react-native-orientation-director/commit/32e6a84d0b768d3e6391c698d10d291e6e7e3c94))
* upgrade react native to latest ([#101](https://github.com/gladiuscode/react-native-orientation-director/issues/101)) ([073e134](https://github.com/gladiuscode/react-native-orientation-director/commit/073e134c8a390da975317fdbe96f2c2297568b02))

## <small>2.6.5 (2025-12-17)</small>

* fix(#98): initial device computation breaking sensor usages on android (#100) ([d877a78](https://github.com/gladiuscode/react-native-orientation-director/commit/d877a78)), closes [#98](https://github.com/gladiuscode/react-native-orientation-director/issues/98) [#100](https://github.com/gladiuscode/react-native-orientation-director/issues/100)

## <small>2.6.4 (2025-11-16)</small>

* fix(android): portrait falsy report when degrees don't match clauses (#96) ([b6a27da](https://github.com/gladiuscode/react-native-orientation-director/commit/b6a27da)), closes [#96](https://github.com/gladiuscode/react-native-orientation-director/issues/96)

## <small>2.6.3 (2025-10-24)</small>

* fix: expo plugin breaking due to override keyword needing to be public in version 54 (#95) ([91d4a30](https://github.com/gladiuscode/react-native-orientation-director/commit/91d4a30)), closes [#95](https://github.com/gladiuscode/react-native-orientation-director/issues/95)

## <small>2.6.2 (2025-10-20)</small>

* fix: expo plugin breaking due to override keyword not supported in version 54 (#92) ([1142126](https://github.com/gladiuscode/react-native-orientation-director/commit/1142126)), closes [#92](https://github.com/gladiuscode/react-native-orientation-director/issues/92)

## <small>2.6.1 (2025-07-27)</small>

* fix(android): broken interface computation (#89) ([26cf330](https://github.com/gladiuscode/react-native-orientation-director/commit/26cf330)), closes [#89](https://github.com/gladiuscode/react-native-orientation-director/issues/89)
* docs: indicate required android imports (#88) ([ef8a429](https://github.com/gladiuscode/react-native-orientation-director/commit/ef8a429)), closes [#88](https://github.com/gladiuscode/react-native-orientation-director/issues/88)

## 2.6.0 (2025-06-28)

* fix(android): face up or down detection and improve portrait (#84) ([9bc1d9c](https://github.com/gladiuscode/react-native-orientation-director/commit/9bc1d9c)), closes [#84](https://github.com/gladiuscode/react-native-orientation-director/issues/84)
* fix(android): increase tolerance to tilts and improve landscape checks (#78) ([11df8e6](https://github.com/gladiuscode/react-native-orientation-director/commit/11df8e6)), closes [#78](https://github.com/gladiuscode/react-native-orientation-director/issues/78)
* fix(iOS): expo plugin override keyword on ios (#86) ([f5465f5](https://github.com/gladiuscode/react-native-orientation-director/commit/f5465f5)), closes [#86](https://github.com/gladiuscode/react-native-orientation-director/issues/86)
* feat: setup package to use exports keyword and expose app.plugin.js (#79) ([38d0df1](https://github.com/gladiuscode/react-native-orientation-director/commit/38d0df1)), closes [#79](https://github.com/gladiuscode/react-native-orientation-director/issues/79)
* feat: upgrade example app (#82) ([8e5f89a](https://github.com/gladiuscode/react-native-orientation-director/commit/8e5f89a)), closes [#82](https://github.com/gladiuscode/react-native-orientation-director/issues/82)
* feat(android): introduce new rotation sensor (#80) ([7397a64](https://github.com/gladiuscode/react-native-orientation-director/commit/7397a64)), closes [#80](https://github.com/gladiuscode/react-native-orientation-director/issues/80)
* chore: improve tools setup (#81) ([8c6739e](https://github.com/gladiuscode/react-native-orientation-director/commit/8c6739e)), closes [#81](https://github.com/gladiuscode/react-native-orientation-director/issues/81)

## <small>2.5.1 (2025-05-25)</small>

* fix(iOS): iOS 15 doesn't lock the interface using provided methods (#76) ([5e178f8](https://github.com/gladiuscode/react-native-orientation-director/commit/5e178f8)), closes [#76](https://github.com/gladiuscode/react-native-orientation-director/issues/76)
* fix(iOS): simulator infinite loop rotating orientation (#74) ([dc634c5](https://github.com/gladiuscode/react-native-orientation-director/commit/dc634c5)), closes [#74](https://github.com/gladiuscode/react-native-orientation-director/issues/74)

## 2.5.0 (2025-05-11)

* feat: upgrade react native to 79.2 (#72) ([0e25040](https://github.com/gladiuscode/react-native-orientation-director/commit/0e25040)), closes [#72](https://github.com/gladiuscode/react-native-orientation-director/issues/72)
* fix(docs): wrong app delegate file mention (#71) ([6ff29e8](https://github.com/gladiuscode/react-native-orientation-director/commit/6ff29e8)), closes [#71](https://github.com/gladiuscode/react-native-orientation-director/issues/71)

# [2.4.0](https://github.com/gladiuscode/react-native-orientation-director/compare/v2.3.2...v2.4.0) (2025-04-10)


### Bug Fixes

* **android:** missing check before unregistering receiver ([#66](https://github.com/gladiuscode/react-native-orientation-director/issues/66)) ([bbebf56](https://github.com/gladiuscode/react-native-orientation-director/commit/bbebf565b84172e2e739d9fdfdcc8e79d50673f5))


### Features

* upgrade react-native-builder-bob and align output support ([#65](https://github.com/gladiuscode/react-native-orientation-director/issues/65)) ([6826ae4](https://github.com/gladiuscode/react-native-orientation-director/commit/6826ae4d83d5d511ff8f20be9bdc200fcae121ef))
* upgrade to .78.2 ([#64](https://github.com/gladiuscode/react-native-orientation-director/issues/64)) ([96876fa](https://github.com/gladiuscode/react-native-orientation-director/commit/96876fa96078f60857d32830365af18ac244591c))

## [2.3.2](https://github.com/gladiuscode/react-native-orientation-director/compare/v2.3.1...v2.3.2) (2025-03-26)


### Bug Fixes

* **plugin:** missing intent and configuration imports logic ([#61](https://github.com/gladiuscode/react-native-orientation-director/issues/61)) ([567ec4d](https://github.com/gladiuscode/react-native-orientation-director/commit/567ec4d9b65ae2fdf3c806d6c87583f0601dc76f))

## [2.3.1](https://github.com/gladiuscode/react-native-orientation-director/compare/v2.3.0...v2.3.1) (2025-03-23)


### Bug Fixes

* **android:** interface orientation listener not working with manual rotation ([#59](https://github.com/gladiuscode/react-native-orientation-director/issues/59)) ([9c93d94](https://github.com/gladiuscode/react-native-orientation-director/commit/9c93d949422a361a66d03b266929b02eefbfa6cb))

# [2.3.0](https://github.com/gladiuscode/react-native-orientation-director/compare/v2.2.0...v2.3.0) (2025-02-27)


### Bug Fixes

* broken lint due to expo deps ([#57](https://github.com/gladiuscode/react-native-orientation-director/issues/57)) ([d150dc9](https://github.com/gladiuscode/react-native-orientation-director/commit/d150dc962fe196012e5a0f50fa917bc35fa09c98))


### Features

* support expo cng ([#54](https://github.com/gladiuscode/react-native-orientation-director/issues/54)) ([e586dd8](https://github.com/gladiuscode/react-native-orientation-director/commit/e586dd8db2f0a30a82669b615cb7a72b60b448f4))
* support react native .77 ([#50](https://github.com/gladiuscode/react-native-orientation-director/issues/50)) ([b7513bd](https://github.com/gladiuscode/react-native-orientation-director/commit/b7513bde9c98cb3ea2648662efd8ccb2572b7b4a))
* upgrade create-react-native-library to latest ([#51](https://github.com/gladiuscode/react-native-orientation-director/issues/51)) ([03c0dd5](https://github.com/gladiuscode/react-native-orientation-director/commit/03c0dd5b05359e36bbc0beeb8045a3c1343f6ced))

# [2.2.0](https://github.com/gladiuscode/react-native-orientation-director/compare/v2.1.0...v2.2.0) (2025-02-04)


### Bug Fixes

* **android:** failing test ([#45](https://github.com/gladiuscode/react-native-orientation-director/issues/45)) ([65e9925](https://github.com/gladiuscode/react-native-orientation-director/commit/65e992526460691edfa106b0984fda9d0382d15d))


### Features

* enhance lockTo to support both landscape orientations ([#44](https://github.com/gladiuscode/react-native-orientation-director/issues/44)) ([fe6e747](https://github.com/gladiuscode/react-native-orientation-director/commit/fe6e7478cfa87215ded478d3f16359e7be96d74a))

# [2.1.0](https://github.com/gladiuscode/react-native-orientation-director/compare/v2.0.0...v2.1.0) (2024-11-10)


### Refactor

* **iOS:** remove manual interface orientation computation ([#41](https://github.com/gladiuscode/react-native-orientation-director/issues/41)) ([1067167](https://github.com/gladiuscode/react-native-orientation-director/commit/10671678623205241cd1e2d920ffbf1ec30588f8))


### Features

* **js:** add is lockable orientation method ([#42](https://github.com/gladiuscode/react-native-orientation-director/issues/42)) ([065f01b](https://github.com/gladiuscode/react-native-orientation-director/commit/065f01b0bbe897eb297c4120eeb3c6cd81a8ff44))
* **js:** extend lockTo method with additional parameter ([#40](https://github.com/gladiuscode/react-native-orientation-director/issues/40)) ([6e245cf](https://github.com/gladiuscode/react-native-orientation-director/commit/6e245cf5b6d149f51e1e7c8456b462914a38ccc1))

# [2.0.0](https://github.com/gladiuscode/react-native-orientation-director/compare/v1.3.0...v2.0.0) (2024-11-02)


### Features

* **android:** add main module and utils tests ([#34](https://github.com/gladiuscode/react-native-orientation-director/issues/34)) ([c0c0137](https://github.com/gladiuscode/react-native-orientation-director/commit/c0c013769c6e61410be214189c84e5ded5116465))
* **android:** enable and disable sensors based on usage ([#36](https://github.com/gladiuscode/react-native-orientation-director/issues/36)) ([dd7fb9e](https://github.com/gladiuscode/react-native-orientation-director/commit/dd7fb9eb65c12ed1669bd060afaba6922b822c5a))
* implement missing device orientations on android ([#32](https://github.com/gladiuscode/react-native-orientation-director/issues/32)) ([1c4c41e](https://github.com/gladiuscode/react-native-orientation-director/commit/1c4c41ea9dcfed8be699f8f5645f26f6c34239b3))
* improve android native structure ([#29](https://github.com/gladiuscode/react-native-orientation-director/issues/29)) ([890a3d3](https://github.com/gladiuscode/react-native-orientation-director/commit/890a3d39499456a0727c670cd638fcc37f2560eb))
* improve example app with navigation ([#37](https://github.com/gladiuscode/react-native-orientation-director/issues/37)) ([0da11be](https://github.com/gladiuscode/react-native-orientation-director/commit/0da11be16078ff70c00c2abdc2a8678891995fb3))
* improve ios native structure ([#30](https://github.com/gladiuscode/react-native-orientation-director/issues/30)) ([d3a7bc3](https://github.com/gladiuscode/react-native-orientation-director/commit/d3a7bc33f31ed0b243d9d242771bce39c67ebeb2))
* upgrade react-native to latest ([#38](https://github.com/gladiuscode/react-native-orientation-director/issues/38)) ([8c23108](https://github.com/gladiuscode/react-native-orientation-director/commit/8c23108bda447cc757544c1c38271f5855458c45))

# [1.3.0](https://github.com/gladiuscode/react-native-orientation-director/compare/v1.2.3...v1.3.0) (2024-09-18)


### Features

* add convert auto rotation to human readable string ([#27](https://github.com/gladiuscode/react-native-orientation-director/issues/27)) ([178fb4b](https://github.com/gladiuscode/react-native-orientation-director/commit/178fb4b8479e50be0f6d6cf6d265863a919e5156))
* upgrade react native ([#28](https://github.com/gladiuscode/react-native-orientation-director/issues/28)) ([a39f322](https://github.com/gladiuscode/react-native-orientation-director/commit/a39f3222717f90cd9c2ea4a6a772528a8f8cf5a4))

## [1.2.3](https://github.com/gladiuscode/react-native-orientation-director/compare/v1.2.2...v1.2.3) (2024-07-28)


### Bug Fixes

* **android:** device orientation converted to unknown during screen rotation ([#22](https://github.com/gladiuscode/react-native-orientation-director/issues/22)) ([0bd13e3](https://github.com/gladiuscode/react-native-orientation-director/commit/0bd13e39fd50663642b8026005d3685c111e1ee5))
* **android:** incorrect onHostPause callback method ([#25](https://github.com/gladiuscode/react-native-orientation-director/issues/25)) ([aa4ff82](https://github.com/gladiuscode/react-native-orientation-director/commit/aa4ff82010bf9a6d0cbd2d0904cc2dc7e87d6778))

## [1.2.2](https://github.com/gladiuscode/react-native-orientation-director/compare/v1.2.1...v1.2.2) (2024-05-28)


### Bug Fixes

* **iOS:** wrong MACRO used for resetSupportedInterfaceOrientations ([#20](https://github.com/gladiuscode/react-native-orientation-director/issues/20)) ([059c78e](https://github.com/gladiuscode/react-native-orientation-director/commit/059c78e434a7d0caacac7815bb225a2e94ac0cdd))

## [1.2.1](https://github.com/gladiuscode/react-native-orientation-director/compare/v1.2.0...v1.2.1) (2024-05-27)


### Bug Fixes

* interface orientation should match bottom bar position ([#17](https://github.com/gladiuscode/react-native-orientation-director/issues/17)) ([7012798](https://github.com/gladiuscode/react-native-orientation-director/commit/701279852f097918cd9989a215a2465391227118))

# [1.2.0](https://github.com/gladiuscode/react-native-orientation-director/compare/v1.1.0...v1.2.0) (2024-05-26)


### Bug Fixes

* **android:** interface orientation value changes even with auto rotation off ([#7](https://github.com/gladiuscode/react-native-orientation-director/issues/7)) ([4d15f08](https://github.com/gladiuscode/react-native-orientation-director/commit/4d15f0880af8c75071a8fa0a954e234576d8a5c8))
* **iOS:** missing check if deviceOrientation is actually supported ([#13](https://github.com/gladiuscode/react-native-orientation-director/issues/13)) ([0e9c382](https://github.com/gladiuscode/react-native-orientation-director/commit/0e9c38274365cf298fd70a114115fb10e62efe2c))
* **iOS:** wrong interface orientation value after reset ([#15](https://github.com/gladiuscode/react-native-orientation-director/issues/15)) ([ce351f7](https://github.com/gladiuscode/react-native-orientation-director/commit/ce351f746fa57a59f3af5b4337c84af9f8fd03a5))


### Features

* **android:** expose auto rotation status to js ([#9](https://github.com/gladiuscode/react-native-orientation-director/issues/9)) ([3815b4d](https://github.com/gladiuscode/react-native-orientation-director/commit/3815b4d4103011dfd5a56d381cd0b37acb747c76))
* reset to initial supported interface orientation ([#11](https://github.com/gladiuscode/react-native-orientation-director/issues/11)) ([e5d4e11](https://github.com/gladiuscode/react-native-orientation-director/commit/e5d4e11d2c692e10274d4da7cf84a2dca2184b71))

# [1.1.0](https://github.com/gladiuscode/react-native-orientation-director/compare/v1.0.1...v1.1.0) (2024-05-25)

## [1.0.1](https://github.com/gladiuscode/react-native-orientation-director/compare/v1.0.0...v1.0.1) (2024-05-22)


### Bug Fixes

* broken swift header import when using use_frameworks! ([2d27d4b](https://github.com/gladiuscode/react-native-orientation-director/commit/2d27d4b693f97be67353b1f10839b695dfe8e996))
* module requires main queue setup since it overrides init ([4cfbd1e](https://github.com/gladiuscode/react-native-orientation-director/commit/4cfbd1ea141e540f6cfde8b58bd2cc8f41d05390))

# 1.0.0 (2024-05-22)


### Bug Fixes

* **android:** gradle.properties ([96e7e7e](https://github.com/gladiuscode/react-native-orientation-director/commit/96e7e7e23268edad6e62ec00e091a22bb5b0242a))
* **android:** interface orientation enum to match iOS ([853a3d9](https://github.com/gladiuscode/react-native-orientation-director/commit/853a3d9109bed3ef6ff2e94e26a0efcbfc8f24c2))
* **android:** interfaceOrientation logic based on deviceOrientation ([610e4cb](https://github.com/gladiuscode/react-native-orientation-director/commit/610e4cb2561c7d11360ec98242e084e678903e31))
* **android:** missing lastInterfaceOrientation set in lockTo method ([2eae9ae](https://github.com/gladiuscode/react-native-orientation-director/commit/2eae9aeb9a2003e6783de288fb33108eb8224ca7))
* **iOS:** interface orientation behavior to follow device orientation ([8c2f2a1](https://github.com/gladiuscode/react-native-orientation-director/commit/8c2f2a1934434506fc6c661cbdd9eaf12962a479))
* **js:** both hooks now use Orientation enum ([f88d6d5](https://github.com/gladiuscode/react-native-orientation-director/commit/f88d6d57ffd736a56a3d70896ea1e173025c0218))
* **js:** broken labels rendering ([664993b](https://github.com/gladiuscode/react-native-orientation-director/commit/664993b7b1cf6bc51c740c47ab8211ae83f633b5))
* **js:** hooks listeners missing remove call ([9a61173](https://github.com/gladiuscode/react-native-orientation-director/commit/9a61173cd392d11106d16a91355ab727f4cf1937))


### Features

* add both iOS and Android app icons ([a38e8a3](https://github.com/gladiuscode/react-native-orientation-director/commit/a38e8a3542633e739ac2c7f2c047863893d3c48b))
* **android:** implement getDeviceOrientation method ([1955530](https://github.com/gladiuscode/react-native-orientation-director/commit/19555300572b265a85ee7b40fca09293a1253863))
* **android:** implement getInterfaceOrientation ([a3e7c6b](https://github.com/gladiuscode/react-native-orientation-director/commit/a3e7c6b225495ec6621a2d58c62ebf8aaeca5dae))
* **android:** implement interface orientation update on device orientation change ([959f30f](https://github.com/gladiuscode/react-native-orientation-director/commit/959f30f93d012171d5af5515675405ece92ec166))
* **android:** implement InterfaceOrientationDidChange event emit ([9c18485](https://github.com/gladiuscode/react-native-orientation-director/commit/9c184854f09cb45b2b4d5062c50add223bfa2276))
* **android:** implement lifecycle event listeners to properly enable/disable sensor listener ([4613976](https://github.com/gladiuscode/react-native-orientation-director/commit/4613976dbd02426c045bb4ac9ca46adbb42f4e4e))
* **android:** implement lockTo given orientation ([d40a7cd](https://github.com/gladiuscode/react-native-orientation-director/commit/d40a7cdceec31b835c44a3e063fb8eeaf65dbd98))
* **android:** implement sensor listener ([1131eb7](https://github.com/gladiuscode/react-native-orientation-director/commit/1131eb7f702f44766c525df7b38f45a21e132fce))
* **android:** implement unlock method ([c43c4f4](https://github.com/gladiuscode/react-native-orientation-director/commit/c43c4f40908f44c0660e7d91b8c653eef7ce829c))
* **android:** improve interfaceOrientation and deviceOrientation computation ([d22dcb6](https://github.com/gladiuscode/react-native-orientation-director/commit/d22dcb6d9d0624381960b4295faf16660da28445))
* **android:** setup new arch compatibility ([c36cfc3](https://github.com/gladiuscode/react-native-orientation-director/commit/c36cfc30f0361e7ee0d5a8ad827511ddd003b87a))
* **android:** setup new arch compatibility ([d896f98](https://github.com/gladiuscode/react-native-orientation-director/commit/d896f981a62ec4495dcbb82b1ebeb0557884a154))
* **example:** showcase getDeviceOrientation usages ([6e65853](https://github.com/gladiuscode/react-native-orientation-director/commit/6e6585324ea3c6369cdefd03f1633656f0d54409))
* **example:** showcase getInterfaceOrientation usages ([4f93e56](https://github.com/gladiuscode/react-native-orientation-director/commit/4f93e565d9ef557cdd7d778e33ea9ba91b13570a))
* **example:** showcase lockTo usages ([7d4f2f6](https://github.com/gladiuscode/react-native-orientation-director/commit/7d4f2f6539e3d817426c42768b724c47cc693593))
* **example:** showcase unlock method usages ([689d915](https://github.com/gladiuscode/react-native-orientation-director/commit/689d9156070c6f13048ecfbd49b90a43fabcb396))
* **example:** showcase useDeviceOrientation usages ([b0eca7f](https://github.com/gladiuscode/react-native-orientation-director/commit/b0eca7fe74eb919928f984724b42b321e3606209))
* **example:** showcase useInterfaceOrientation usages ([ef7d2bf](https://github.com/gladiuscode/react-native-orientation-director/commit/ef7d2bf8a5b81f54c7120b6eb32bde468d326f37))
* **iOS:** adapt logic to android and implement interface orientation update on device orientation ([f7be922](https://github.com/gladiuscode/react-native-orientation-director/commit/f7be92205d226b42d317f5d08aea12cbfd3a4b07))
* **iOS:** implement faceUp and faceDown deviceOrientation handling ([83d05e4](https://github.com/gladiuscode/react-native-orientation-director/commit/83d05e452561af9e5028903f7d58b31c5fa8606b))
* **iOS:** implement getDeviceOrientation method ([a6b700a](https://github.com/gladiuscode/react-native-orientation-director/commit/a6b700a44372946b6fa44da38c69186d25c2c226))
* **iOS:** implement getInterfaceOrientation ([112a9f2](https://github.com/gladiuscode/react-native-orientation-director/commit/112a9f241a5d99511dc88f125f4cb6dc6f2ae9d4))
* **iOS:** implement InterfaceOrientationDidChange event emit ([4f7843c](https://github.com/gladiuscode/react-native-orientation-director/commit/4f7843c9232034b1f8eaca4bba15e8b9b9aaf62e))
* **iOS:** implement listeners observers to avoid sending events if js is not listening ([d957dc5](https://github.com/gladiuscode/react-native-orientation-director/commit/d957dc525c12df6c0a41fd8e0d5abda81927ea33))
* **iOS:** implement lockTo given orientation ([28e0cc1](https://github.com/gladiuscode/react-native-orientation-director/commit/28e0cc111da6b32a27514cc6c6ca2164cac25add))
* **iOS:** implement sensor listener ([c47a46e](https://github.com/gladiuscode/react-native-orientation-director/commit/c47a46e6eb09c9baccb9a184dbb53c47ef2a26e5))
* **iOS:** implement unlock method ([b6f7826](https://github.com/gladiuscode/react-native-orientation-director/commit/b6f7826be123998f1ba39c31912d70faf2794efa))
* **iOS:** improve code structure and fix device orientation event ([64a65ca](https://github.com/gladiuscode/react-native-orientation-director/commit/64a65cabaa8d067b611cb7a35b5a1c3f39618244))
* **iOS:** improve interfaceOrientation and deviceOrientation computation ([914c3d5](https://github.com/gladiuscode/react-native-orientation-director/commit/914c3d5cff88fa520a12a606a83db5605def5fe9))
* **iOS:** setup new arch compatibility ([ff37c5f](https://github.com/gladiuscode/react-native-orientation-director/commit/ff37c5fdb18510d54498e7222ce574e788fdbf76))
* **js:** implement getDeviceOrientation method ([f6f768f](https://github.com/gladiuscode/react-native-orientation-director/commit/f6f768fbdfa27c1528be57d9fa7657bae73ebbce))
* **js:** implement getInterfaceOrientation ([f3d581b](https://github.com/gladiuscode/react-native-orientation-director/commit/f3d581bbd93e50193ea82785827b098350d1af9c))
* **js:** implement interfaceOrientationDidChange event emit ([58784d5](https://github.com/gladiuscode/react-native-orientation-director/commit/58784d5f4e25ddcf77f48aaa5661ba7b261a6872))
* **js:** implement listenForDeviceOrientationChanges and enhance code structure ([12a8184](https://github.com/gladiuscode/react-native-orientation-director/commit/12a81843717a4ec5536e12bea2e6faa1ccb54936))
* **js:** implement lockTo given orientation ([8c42c23](https://github.com/gladiuscode/react-native-orientation-director/commit/8c42c23e14cf055a21e853e6ef1dba33998c72e2))
* **js:** implement unlock method ([c063acc](https://github.com/gladiuscode/react-native-orientation-director/commit/c063acc4280e4b4a1844096340992089bf890563))

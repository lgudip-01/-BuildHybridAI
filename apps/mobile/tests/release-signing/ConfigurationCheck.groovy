// Execute the actual pre-android configuration block, with only Gradle's file lookup/error type stood in.
// No Android SDK, keystore parsing, signing, network or real local configuration is used.
class GradleException extends RuntimeException {
    GradleException(String message) { super(message) }
}

def source = new File(args[0]).getText('UTF-8')
def boundary = source.indexOf('\nandroid {')
assert boundary > 0: 'Expected the Android DSL after signing configuration'
def prefix = source.substring(0, boundary).replaceFirst(/(?m)^apply plugin: 'com.android.application'\s*\n/, '')
def root = new File(args[1])
def project = new Expando(file: { String path ->
    def file = new File(path)
    file.isAbsolute() ? file : new File(root, path)
})
def binding = new Binding(rootProject: project)
try {
    def configured = new GroovyShell(this.class.classLoader, binding).evaluate(prefix + '\nreturn signRelease\n')
    println(configured ? 'SIGNED_CONFIG' : 'UNSIGNED')
} catch (GradleException error) {
    println('REJECTED: ' + error.message)
}

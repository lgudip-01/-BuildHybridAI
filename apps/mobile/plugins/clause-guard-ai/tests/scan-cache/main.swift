import Foundation

let fm = FileManager.default
let root = fm.temporaryDirectory.appendingPathComponent("scan-cache-tests-\(UUID())")
try fm.createDirectory(at: root, withIntermediateDirectories: true)
defer { try? fm.removeItem(at: root) }
var passed = 0
func check(_ condition: Bool) { precondition(condition) }
func test(_ name: String, _ body: (URL, URL) throws -> Void) throws {
    let caches = root.appendingPathComponent(UUID().uuidString)
    let scans = caches.appendingPathComponent("com.apple.DocumentCamera/Scans")
    try fm.createDirectory(at: scans, withIntermediateDirectories: true)
    try body(caches, scans)
    passed += 1
    print("PASS: \(name)")
}
func expectFailure(_ caches: URL) {
    do { try ScanImageCache.clear(in: caches); fatalError("Unsafe cache accepted") }
    catch { }
}
try test("missing cache is harmless") { caches, scans in
    try fm.removeItem(at: scans.deletingLastPathComponent())
    try ScanImageCache.clear(in: caches)
}
try test("observed UUID JPEGs removed; unrelated cache preserved; repeat is safe") { caches, scans in
    for ext in ["jpg", "JPEG"] {
        try Data([1, 2, 3]).write(to: scans.appendingPathComponent("\(UUID()).\(ext)"))
    }
    let unrelated = caches.appendingPathComponent("vault-sentinel")
    try Data([4]).write(to: unrelated)
    try ScanImageCache.clear(in: caches)
    try ScanImageCache.clear(in: caches)
    check(try fm.contentsOfDirectory(atPath: scans.path).isEmpty)
    check(try Data(contentsOf: unrelated) == Data([4]))
}
try test("unknown files prevent deletion of any listed image") { caches, scans in
    let image = scans.appendingPathComponent("\(UUID()).jpg")
    try Data([1]).write(to: image)
    try Data([2]).write(to: scans.appendingPathComponent("unknown.txt"))
    expectFailure(caches)
    assert(fm.fileExists(atPath: image.path))
}
try test("image symlink target is preserved") { caches, scans in
    let sentinel = caches.appendingPathComponent("sentinel")
    try Data([8]).write(to: sentinel)
    try fm.createSymbolicLink(at: scans.appendingPathComponent("\(UUID()).jpg"), withDestinationURL: sentinel)
    expectFailure(caches)
    check(try Data(contentsOf: sentinel) == Data([8]))
}
try test("directory symlink cannot escape") { caches, scans in
    let outside = root.appendingPathComponent(UUID().uuidString)
    try fm.createDirectory(at: outside, withIntermediateDirectories: true)
    let sentinel = outside.appendingPathComponent("\(UUID()).jpg")
    try Data([9]).write(to: sentinel)
    try fm.removeItem(at: scans)
    try fm.createSymbolicLink(at: scans, withDestinationURL: outside)
    expectFailure(caches)
    assert(fm.fileExists(atPath: sentinel.path))
}
try test("nested directories cannot be recursively purged") { caches, scans in
    let nested = scans.appendingPathComponent("\(UUID()).jpg")
    try fm.createDirectory(at: nested, withIntermediateDirectories: true)
    expectFailure(caches)
    assert(fm.fileExists(atPath: nested.path))
}
try test("parent symlink cannot escape") { caches, scans in
    let parent = scans.deletingLastPathComponent()
    let outside = root.appendingPathComponent(UUID().uuidString)
    try fm.moveItem(at: parent, to: outside)
    try fm.createSymbolicLink(at: parent, withDestinationURL: outside)
    expectFailure(caches)
    assert(fm.fileExists(atPath: outside.appendingPathComponent("Scans").path))
}
final class DeniedRemoval: FileManager {
    override func removeItem(at URL: URL) throws { throw CocoaError(.fileWriteNoPermission) }
}
try test("deletion failure propagates instead of claiming cleanup") { caches, scans in
    let image = scans.appendingPathComponent("\(UUID()).jpg")
    try Data([7]).write(to: image)
    do {
        try ScanImageCache.clear(in: caches, fileManager: DeniedRemoval())
        fatalError("Deletion failure suppressed")
    } catch { }
    assert(fm.fileExists(atPath: image.path))
}
print("\(passed) scan-cache behavior tests passed")

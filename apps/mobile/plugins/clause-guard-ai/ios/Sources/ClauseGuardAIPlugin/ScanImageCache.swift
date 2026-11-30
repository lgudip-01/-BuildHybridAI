import Foundation

/// VisionKit was observed retaining UUID-named JPEGs here on the physical iPhone.
/// This is an observed implementation detail, not an Apple cleanup guarantee.
/// Never recurse, follow symbolic links, or remove unrelated cache entries.
enum ScanImageCache {
    static func clear(in caches: URL, fileManager: FileManager = .default) throws {
        var directory = caches
        for component in ["com.apple.DocumentCamera", "Scans"] {
            directory.appendPathComponent(component, isDirectory: true)
            do {
                let values = try directory.resourceValues(forKeys: [.isSymbolicLinkKey, .isDirectoryKey])
                guard values.isSymbolicLink != true, values.isDirectory == true else {
                    throw CocoaError(.fileReadInvalidFileName)
                }
            } catch let error as CocoaError where error.code == .fileReadNoSuchFile {
                return
            }
        }
        let files = try fileManager.contentsOfDirectory(at: directory,
            includingPropertiesForKeys: [.isRegularFileKey, .isSymbolicLinkKey])
        // Validate the entire listing before deleting anything. An unfamiliar SDK
        // layout fails closed rather than broadening the deletion scope.
        for file in files {
            let values = try file.resourceValues(forKeys: [.isRegularFileKey, .isSymbolicLinkKey])
            guard values.isRegularFile == true, values.isSymbolicLink != true,
                  ["jpg", "jpeg"].contains(file.pathExtension.lowercased()),
                  UUID(uuidString: file.deletingPathExtension().lastPathComponent) != nil else {
                throw CocoaError(.fileReadInvalidFileName)
            }
        }
        for file in files { try fileManager.removeItem(at: file) }
        guard try fileManager.contentsOfDirectory(atPath: directory.path).isEmpty else {
            throw CocoaError(.fileWriteUnknown)
        }
    }
}

---
title: "AppDataSchemaPath"
description: "Locates the Schema folder used by the running Velox instance or isolated Test candidate."
sidebar_position: 10
classification: public
status: review-required
owner: Cam Hart
keywords:
  - velox
  - scripting
  - config
  - schema
  - path
---

```Delphi
Function AppDataSchemaPath : string
```

### Example
```Delphi
procedure ScriptEvent(var Value: variant);
begin
  Value := AppDataSchemaPath + 'Orders.xsd';
end;
```

### Usage

`AppDataSchemaPath` returns the `Schema\` directory with a trailing backslash. Use it to locate schema files for the running instance. When a Test candidate and Production read different schemas, check the path and file version on each host. An isolated Test candidate can use a separate resource root. Read the value in the process that performs the work.

### Additional Technical Info

`GetAppDataPath` uses the instance root by default. For a process started with `-test` or `-testonly` and a valid adjacent `TestResourcesFolder.cfg`, it uses the candidate’s resource root for this folder. It attempts to create the subdirectory when missing.

The default path is normally `C:\ProgramData\Velox\Schema\`; it includes a trailing backslash.

**Implementation and use**

The PascalScript binding invokes `GetAppDataPath('Schema\')`. The helper checks the composed directory and calls `ForceDirectories` if it is missing, protected by the product's process-wide path critical section.

The function only supplies a directory string. It does not choose an XSD/JSON schema, validate schema syntax, load a file, resolve imports, check versions or associate a schema with a file definition. Prefer stable, explicit filenames and controlled deployment because changing a shared schema can affect multiple flows or Designer sessions.

Reading the accessor can perform I/O. The ignored `ForceDirectories` return means callers must handle an absent/unwritable directory when opening a file. Other processes are not serialized by the in-process lock.

**Related entries and official references**

- [`AppDataPath`](AppDataPath.md) defines the shared root.
- [`AppDataScriptPath`](AppDataScriptPath.md) is the separate script-resource directory.
- [Embarcadero: ForceDirectories](https://docwiki.embarcadero.com/Libraries/Athens/en/System.SysUtils.ForceDirectories)
- [Free Pascal: ForceDirectories](https://www.freepascal.org/docs-html/rtl/sysutils/forcedirectories.html) (compatibility reference)

<small>Created 2026-07-19</small>
<small>Created 2026-07-15</small>

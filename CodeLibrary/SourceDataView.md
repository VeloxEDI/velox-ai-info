### Example

```Delphi
procedure ScriptEvent(var Value: Variant);
begin
  Value := Null;
  if %s.Eof then Exit;
  if not %s.FieldExists('ExampleCode') then Exit;
  Value := %s['ExampleCode'].Value;
end;
```

### Usage

Read the current record in the source view of type `%s`. Replace `ExampleCode` with a field from the source Definition. The example leaves the cursor where it is and returns Null when there is no current record or the optional field is absent.

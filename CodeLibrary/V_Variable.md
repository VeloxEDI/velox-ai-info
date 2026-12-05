### Example

```Delphi
procedure OnMapEvent(var Value: Variant);
begin
  // MyVariable is a configured code in the %s group.
  Value := %s['MyVariable'].AsString;
end;
```

### Usage

Read a configured value from the `%s` Variable Group by its variable code. Replace `MyVariable` with a code that exists in the group. This example returns its text value to the current Map event.

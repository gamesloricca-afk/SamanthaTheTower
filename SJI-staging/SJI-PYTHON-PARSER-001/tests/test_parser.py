import sys, unittest
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]))
from tower_sdk_compat import SaveReadError,coerce_save_number,find_battle_history_items,parse_tool_export_json,read_save_list_items,read_section_observations
FIXTURE=Path(__file__).resolve().parents[1]/"fixtures"/"synthetic-tool-export.json"
class ParserTests(unittest.TestCase):
 def test_canonicalization_and_unknown_preservation(self):
  root=parse_tool_export_json(FIXTURE.read_bytes()); self.assertIn("researchLevel",root); self.assertIn("inventory",root)
  self.assertNotIn("moduleInventory",root); self.assertEqual(root["futureUnknownField"]["nested"]["keep"],"untouched")
 def test_bom_and_whitespace(self):
  root=parse_tool_export_json(b'\xef\xbb\xbf  {"ResearchLevel":[],"VersionNumber":1}'); self.assertEqual(root["researchLevel"],[])
 def test_malformed_unrelated_and_array_root(self):
  for raw in (b"{",b'{"hello":1}',b"not json",b"[]"):
   with self.subTest(raw=raw),self.assertRaises(SaveReadError): parse_tool_export_json(raw)
 def test_schema_validation(self):
  for raw in (b'{"ResearchLevel":[true]}',b'{"VersionNumber":"1262","ResearchLevel":[]}',b'{"BattleHistory":12}'):
   with self.subTest(raw=raw),self.assertRaises(SaveReadError): parse_tool_export_json(raw)
 def test_unsafe_and_collision(self):
  for raw in (b'{"ResearchLevel":[],"nested":{"constructor":1}}',b'{"ResearchLevel":[],"VersionNumber":1,"versionNumber":2}'):
   with self.subTest(raw=raw),self.assertRaises(SaveReadError): parse_tool_export_json(raw)
 def test_depth_and_size(self):
  deep=('{ "ResearchLevel": [], "x": '+'['*102+'0'+']'*102+'}').encode()
  with self.assertRaises(SaveReadError): parse_tool_export_json(deep)
  with self.assertRaises(SaveReadError): parse_tool_export_json(FIXTURE.read_bytes(),10)
 def test_number_coercion(self):
  self.assertEqual(coerce_save_number(True),1); self.assertEqual(coerce_save_number({"value__":"4"}),4)
  self.assertEqual(coerce_save_number({"mantissa":12,"exponent":2}),1200); self.assertIsNone(coerce_save_number("x"))
 def test_huge_integer_coercion_is_safe(self):
  self.assertIsNone(coerce_save_number(10**10000))
 def test_unity_list_size(self):
  value={"_items":[{"wave":1},{"wave":2},{"wave":999}],"_size":2}
  self.assertEqual(read_save_list_items(value),[{"wave":1},{"wave":2}])
  self.assertEqual(find_battle_history_items({"BattleHistory":value}),[{"wave":1},{"wave":2}])
 def test_seven_groups_are_raw_observations(self):
  groups=read_section_observations(parse_tool_export_json(FIXTURE.read_bytes()))
  self.assertEqual(set(groups),{"workshop","modules","cards","labs","perks","relics","battleHistory"})
  self.assertEqual(groups["workshop"]["interpretation"],"RAW_SOURCE_OBSERVATION_NOT_TYPED_SDK_EXTRACTION")
  self.assertGreater(groups["modules"]["fieldCount"],0)
if __name__=="__main__": unittest.main()

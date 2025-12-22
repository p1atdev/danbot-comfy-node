from ..type import DANBOT_CATEGORY


class ConcatStringNode:
    def __init__(self):
        pass

    @classmethod
    def INPUT_TYPES(s):
        return {
            "optional": {
                "string_1": ("STRING", {"forceInput": True}),
                "string_2": ("STRING", {"forceInput": True}),
                "string_3": ("STRING", {"forceInput": True}),
                "string_4": ("STRING", {"forceInput": True}),
                "string_5": ("STRING", {"forceInput": True}),
                "string_6": ("STRING", {"forceInput": True}),
                "separator": ("STRING", {"default": ", ", "multiline": True}),
            },
        }

    RETURN_TYPES = ("STRING",)

    FUNCTION = "concat"

    OUTPUT_NODE = False

    CATEGORY = DANBOT_CATEGORY + "/utils"
    DESCRIPTION = "Concats the input strings. Use \\n for a newline separator."

    def concat(
        self,
        string_1: str | None = "",
        string_2: str | None = "",
        string_3: str | None = "",
        string_4: str | None = "",
        string_5: str | None = "",
        string_6: str | None = "",
        separator: str | None = ", ",
    ):
        strings = [string_1, string_2, string_3, string_4, string_5, string_6]
        strings = [
            string.strip()
            for string in strings
            if isinstance(string, str) and string.strip()
        ]
        separator_value = ", "
        if isinstance(separator, str) and separator:
            separator_value = (
                separator.replace("\r\n", "\n")
                .replace("\\r\\n", "\n")
                .replace("\\n", "\n")
            )
        result = separator_value.join(strings)
        return (result,)
